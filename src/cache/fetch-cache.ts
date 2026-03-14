/**
 * Fetch Cache Module
 *
 * LRU cache with TTL support and in-flight request deduplication.
 * Prevents redundant external fetches when the same URL is requested multiple times.
 */

export interface CacheEntry {
  data: unknown;
  contentType: string;
  createdAt: number;
  expiresAt: number;
  size: number;
}

export interface CacheOptions {
  maxSize?: number;       // Max cache size in bytes (default: 50MB)
  defaultTtl?: number;    // Default TTL in ms (default: 5 min)
  maxEntries?: number;    // Max entries (default: 1000)
}

export interface FetchOptions {
  ttl?: number;           // Override TTL for this request
  skipCache?: boolean;    // Bypass cache, always fetch
  forceRefresh?: boolean; // Fetch and update cache
  binary?: boolean;       // Return as base64 binary
}

export interface FetchResult {
  data: unknown;
  contentType: string;
  fromCache: boolean;
}

export interface CacheStats {
  hits: number;
  misses: number;
  size: number;
  entries: number;
  inFlight: number;
}

// TTL rules by URL pattern (checked in order)
const TTL_RULES: Array<{ pattern: RegExp; ttl: number }> = [
  // Static files: 30 minutes
  { pattern: /\.(json|csv|txt)(\?|$)/i, ttl: 30 * 60 * 1000 },
  // Observable/static data: 30 minutes
  { pattern: /observableusercontent\.com/i, ttl: 30 * 60 * 1000 },
  // GitHub raw: 15 minutes
  { pattern: /raw\.githubusercontent\.com/i, ttl: 15 * 60 * 1000 },
  // API endpoints: 5 minutes
  { pattern: /api\//i, ttl: 5 * 60 * 1000 },
  // Default: 5 minutes
  { pattern: /.*/, ttl: 5 * 60 * 1000 },
];

/**
 * Get TTL for a URL based on content type patterns
 */
function getTtlForUrl(url: string): number {
  for (const rule of TTL_RULES) {
    if (rule.pattern.test(url)) {
      return rule.ttl;
    }
  }
  return 5 * 60 * 1000; // Default 5 minutes
}

class FetchHttpError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "FetchHttpError";
    this.status = status;
  }
}

/**
 * Generate a deterministic cache key from URL and cache-safe options.
 */
function generateCacheKey(url: string, options?: RequestInit): string {
  const normalizedOptions = options
    ? JSON.stringify(
        Object.keys(options)
          .sort()
          .reduce((acc, key) => {
            // Skip signal from cache key; non-GET/HEAD requests bypass cache entirely.
            if (key !== 'signal') {
              acc[key] = (options as Record<string, unknown>)[key];
            }
            return acc;
          }, {} as Record<string, unknown>)
      )
    : '';
  return `${url}:${normalizedOptions}`;
}

/**
 * Estimate the size of data in bytes
 */
function estimateSize(data: unknown): number {
  if (typeof data === 'string') {
    return data.length * 2; // UTF-16
  }
  if (data instanceof ArrayBuffer) {
    return data.byteLength;
  }
  return JSON.stringify(data).length * 2;
}

/**
 * LRU Node for doubly-linked list
 */
interface LRUNode {
  key: string;
  prev: LRUNode | null;
  next: LRUNode | null;
}

/**
 * FetchCache - LRU cache with TTL and in-flight deduplication
 */
export class FetchCache {
  private cache: Map<string, CacheEntry> = new Map();
  private inFlight: Map<string, Promise<CacheEntry>> = new Map();

  // LRU tracking
  private lruHead: LRUNode | null = null;
  private lruTail: LRUNode | null = null;
  private lruNodes: Map<string, LRUNode> = new Map();

  // Stats
  private hits = 0;
  private misses = 0;
  private totalSize = 0;

  // Config
  private maxSize: number;
  private maxEntries: number;
  private defaultTtl: number;

  constructor(options: CacheOptions = {}) {
    this.maxSize = options.maxSize ?? 50 * 1024 * 1024; // 50MB
    this.maxEntries = options.maxEntries ?? 1000;
    this.defaultTtl = options.defaultTtl ?? 5 * 60 * 1000; // 5 minutes
  }

  /**
   * Move a key to the front of the LRU list (most recently used)
   */
  private touchLru(key: string): void {
    let node = this.lruNodes.get(key);

    if (!node) {
      // Create new node
      node = { key, prev: null, next: this.lruHead };
      this.lruNodes.set(key, node);

      if (this.lruHead) {
        this.lruHead.prev = node;
      }
      this.lruHead = node;

      if (!this.lruTail) {
        this.lruTail = node;
      }
      return;
    }

    // Already at head
    if (node === this.lruHead) {
      return;
    }

    // Remove from current position
    if (node.prev) {
      node.prev.next = node.next;
    }
    if (node.next) {
      node.next.prev = node.prev;
    }
    if (node === this.lruTail) {
      this.lruTail = node.prev;
    }

    // Move to head
    node.prev = null;
    node.next = this.lruHead;
    if (this.lruHead) {
      this.lruHead.prev = node;
    }
    this.lruHead = node;
  }

  /**
   * Remove a key from the LRU list
   */
  private removeLru(key: string): void {
    const node = this.lruNodes.get(key);
    if (!node) return;

    if (node.prev) {
      node.prev.next = node.next;
    } else {
      this.lruHead = node.next;
    }

    if (node.next) {
      node.next.prev = node.prev;
    } else {
      this.lruTail = node.prev;
    }

    this.lruNodes.delete(key);
  }

  /**
   * Evict least recently used entries until we're under limits
   */
  private evictIfNeeded(): void {
    while (
      (this.totalSize > this.maxSize || this.cache.size > this.maxEntries) &&
      this.lruTail
    ) {
      const key = this.lruTail.key;
      const entry = this.cache.get(key);
      if (entry) {
        this.totalSize -= entry.size;
        this.cache.delete(key);
      }
      this.removeLru(key);
    }
  }

  /**
   * Check if a cache entry is expired
   */
  private isExpired(entry: CacheEntry): boolean {
    return Date.now() > entry.expiresAt;
  }

  /**
   * Fetch a URL with caching and deduplication
   */
  async fetch(
    url: string,
    options?: RequestInit,
    cacheOptions: FetchOptions = {}
  ): Promise<FetchResult> {
    const { ttl, skipCache, forceRefresh, binary } = cacheOptions;
    const method = (options?.method || 'GET').toUpperCase();
    const cacheable = method === 'GET' || method === 'HEAD';
    const cacheKey = generateCacheKey(url, options);

    if (!cacheable) {
      this.misses++;
      const entry = await this.doFetch(url, options, binary, ttl);
      return {
        data: entry.data,
        contentType: entry.contentType,
        fromCache: false,
      };
    }

    // Skip cache if requested
    if (!skipCache && !forceRefresh) {
      const cached = this.cache.get(cacheKey);
      if (cached && !this.isExpired(cached)) {
        this.hits++;
        this.touchLru(cacheKey);
        return {
          data: cached.data,
          contentType: cached.contentType,
          fromCache: true,
        };
      }
    }

    this.misses++;

    // Check for in-flight request (deduplication)
    if (!forceRefresh) {
      const inFlightPromise = this.inFlight.get(cacheKey);
      if (inFlightPromise) {
        const entry = await inFlightPromise;
        return {
          data: entry.data,
          contentType: entry.contentType,
          fromCache: true, // Deduplicated counts as "cached"
        };
      }
    }

    // Create fetch promise
    const fetchPromise = this.doFetch(url, options, binary, ttl);
    this.inFlight.set(cacheKey, fetchPromise);

    try {
      const entry = await fetchPromise;

      // Store in cache
      const existingEntry = this.cache.get(cacheKey);
      if (existingEntry) {
        this.totalSize -= existingEntry.size;
      }

      this.cache.set(cacheKey, entry);
      this.totalSize += entry.size;
      this.touchLru(cacheKey);
      this.evictIfNeeded();

      return {
        data: entry.data,
        contentType: entry.contentType,
        fromCache: false,
      };
    } finally {
      this.inFlight.delete(cacheKey);
    }
  }

  /**
   * Actually perform the fetch
   */
  private async doFetch(
    url: string,
    options?: RequestInit,
    binary?: boolean,
    customTtl?: number
  ): Promise<CacheEntry> {
    const response = await fetch(url, options || {});
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok) {
      const errorBody = await response.text().catch(() => '');
      const detail = errorBody.trim().slice(0, 200);
      const message = detail
        ? `Upstream fetch failed with HTTP ${response.status}: ${detail}`
        : `Upstream fetch failed with HTTP ${response.status}`;
      throw new FetchHttpError(response.status, message);
    }

    let data: unknown;
    let size: number;

    if (binary) {
      const buffer = await response.arrayBuffer();
      data = btoa(String.fromCharCode(...new Uint8Array(buffer)));
      size = buffer.byteLength;
    } else if (contentType.includes('application/json')) {
      data = await response.json();
      size = estimateSize(data);
    } else {
      data = await response.text();
      size = estimateSize(data);
    }

    const now = Date.now();
    const ttl = customTtl ?? getTtlForUrl(url);

    return {
      data,
      contentType: binary ? 'binary' : contentType.includes('application/json') ? 'json' : 'text',
      createdAt: now,
      expiresAt: now + ttl,
      size,
    };
  }

  /**
   * Invalidate cache entries matching a pattern
   */
  invalidate(pattern: string | RegExp): number {
    const regex = typeof pattern === 'string' ? new RegExp(pattern) : pattern;
    let count = 0;

    for (const key of this.cache.keys()) {
      if (regex.test(key)) {
        const entry = this.cache.get(key);
        if (entry) {
          this.totalSize -= entry.size;
        }
        this.cache.delete(key);
        this.removeLru(key);
        count++;
      }
    }

    return count;
  }

  /**
   * Clear all cache entries
   */
  clear(): number {
    const count = this.cache.size;
    this.cache.clear();
    this.lruNodes.clear();
    this.lruHead = null;
    this.lruTail = null;
    this.totalSize = 0;
    return count;
  }

  /**
   * Get cache statistics
   */
  stats(): CacheStats {
    return {
      hits: this.hits,
      misses: this.misses,
      size: this.totalSize,
      entries: this.cache.size,
      inFlight: this.inFlight.size,
    };
  }
}
