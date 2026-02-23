/**
 * Semaphore Module
 *
 * Concurrency control using async-sema with per-domain rate limiting.
 */

import { Sema } from "async-sema";

export interface SemaphoreConfig {
  globalConcurrency?: number;    // Max concurrent fetches globally (default: 5)
  perDomainConcurrency?: number; // Max concurrent fetches per domain (default: 2)
  inferenceConcurrency?: number; // Max concurrent inference calls (default: 2)
}

/**
 * Extract domain from URL
 */
function extractDomain(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname;
  } catch {
    return 'unknown';
  }
}

/**
 * RateLimiter - Manages concurrency limits for different operation types
 */
export class RateLimiter {
  private globalSema: Sema;
  private domainSemas: Map<string, Sema> = new Map();
  private inferenceSema: Sema;

  private perDomainConcurrency: number;

  constructor(config: SemaphoreConfig = {}) {
    const {
      globalConcurrency = 5,
      perDomainConcurrency = 2,
      inferenceConcurrency = 2,
    } = config;

    this.globalSema = new Sema(globalConcurrency);
    this.inferenceSema = new Sema(inferenceConcurrency);
    this.perDomainConcurrency = perDomainConcurrency;
  }

  /**
   * Get or create a semaphore for a domain
   */
  private getDomainSema(domain: string): Sema {
    let sema = this.domainSemas.get(domain);
    if (!sema) {
      sema = new Sema(this.perDomainConcurrency);
      this.domainSemas.set(domain, sema);
    }
    return sema;
  }

  /**
   * Run a fetch operation with rate limiting
   */
  async runFetch<T>(url: string, fn: () => Promise<T>): Promise<T> {
    const domain = extractDomain(url);
    const domainSema = this.getDomainSema(domain);

    // Acquire both global and per-domain semaphores
    await this.globalSema.acquire();
    await domainSema.acquire();

    try {
      return await fn();
    } finally {
      domainSema.release();
      this.globalSema.release();
    }
  }

  /**
   * Run an inference operation with rate limiting
   */
  async runInference<T>(fn: () => Promise<T>): Promise<T> {
    await this.inferenceSema.acquire();
    try {
      return await fn();
    } finally {
      this.inferenceSema.release();
    }
  }

  /**
   * Get current concurrency stats
   */
  stats(): { global: number; inference: number; domains: Record<string, number> } {
    const domains: Record<string, number> = {};
    for (const [domain, sema] of this.domainSemas) {
      // async-sema doesn't expose current count, so we track it separately if needed
      domains[domain] = 0; // Placeholder
    }

    return {
      global: 0, // Placeholder
      inference: 0,
      domains,
    };
  }
}
