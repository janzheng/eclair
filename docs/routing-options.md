# Celine Notebook URL Routing

## ✅ Implemented: Path-Based Routing

URLs now use clean path-based format:

```
http://localhost:8030/pulsar-signals
http://localhost:8030/working-with-apis#cell-api-2
http://localhost:8030/data-visualization-basics#my-heading
```

## URL Format

| Type | Format | Example |
|------|--------|---------|
| Notebook/Page | `/slug` | `/pulsar-signals` |
| With anchor | `/slug#anchor-id` | `/working-with-apis#cell-api-2` |
| Root | `/` | Home (shows last active or first notebook) |

## How It Works

### Navigation Flow
1. User clicks sidebar item → `selectNotebook()` → `updateUrl()` → History API
2. Browser back/forward → `popstate` event → `handleUrl()` → `selectNotebook()`
3. Hash change (anchor click) → `hashchange` event → `handleAnchor()` → scroll

### Key Functions

```javascript
// Get slug for an item (stored in metadata or generated from name)
getResolvedSlug(item)

// Find item by slug
findItemBySlug(slug)

// Update browser URL
updateUrl(notebookId, anchorId)

// Handle URL changes (popstate)
handleUrl()

// Handle anchor scrolling
handleAnchor()
```

## Legacy URL Migration

Old hash-based URLs are automatically migrated:

| Old Format | New Format |
|------------|------------|
| `#notebook=slug` | `/slug` |
| `#notebook=slug&cell=id` | `/slug#id` |
| `#slug` | `/slug` |
| `#slug/anchor` | `/slug#anchor` |

Migration happens on page load via `migrateLegacyUrl()`.

## Server Requirements

The Deno/Hono server already handles this:

```typescript
// Serves index.html for all non-API paths
app.get("/*", (c) => c.html(indexHtml));
```

No server changes were needed!

## Copying Links

- Click the link icon on any heading → copies `/slug#heading-id`
- Use `copyAnchorLink(type, id)` programmatically

## Benefits

- ✅ Clean, readable URLs
- ✅ SEO-friendly (no hash fragments for main content)
- ✅ Works with browser back/forward
- ✅ Anchor scrolling with highlight effect
- ✅ Legacy URLs auto-migrate
- ✅ Stored slugs respected (from settings panel)
