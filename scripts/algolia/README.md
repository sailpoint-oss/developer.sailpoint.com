# Algolia search

The site search uses the Algolia index `crawler_Developer_Documentation`. The Algolia Crawler creates the index. The search bar in the site header (`src/theme/SearchBar`) queries it.

## Files

| File | Purpose |
| --- | --- |
| `crawler.js` | A copy of the crawler code in the Algolia Crawler editor. |
| `crawler.test.mjs` | Tests for the record extractors in `crawler.js`. |
| `apply-settings.mjs` | Applies `initialIndexSettings` from `crawler.js` to the live index. |
| `load-config.mjs` | Reads `crawler.js` for the two scripts above. |

## How the index is organized

Every record has a `content_type` attribute. The search bar shows one section for each value, and the filter chips filter on it.

| `content_type` | Pages |
| --- | --- |
| `api` | API pages under `/docs/api/**` (ISC, NERM and IIQ). |
| `docs` | Guides, extensibility, connectivity, IIQ, tools and community pages. |
| `cli` | CLI pages under `/docs/tools/cli/**`. |
| `sdk` | SDK pages under `/docs/tools/sdk/**`, with `sdk_language`. |
| `blog` | Blog posts at `/blog/<slug>`. |
| `video` | Videos at `/videos/<slug>`. |

Every record has `keywords` from the page front matter. API endpoint pages also have `api_method` and `api_path`. Blog posts and videos also have `date`, `date_timestamp`, `author`, `image` and `tags`. The `author` field is searchable, so a name finds that person's posts and videos.

Blog posts and videos come from Discourse. `PostPage.tsx` and `VideoPage.tsx` put the post text in a `.search-post-body` element. The metadata is in `data-search-*` attributes on that element. If you change those pages, keep that element. Without it, the crawler finds no text.

## Change the crawler

1. Edit `crawler.js`.
2. Run the tests:

   ```sh
   node --test scripts/algolia/crawler.test.mjs
   ```

3. Paste `crawler.js` into the Algolia Crawler editor. Keep the `appId` and `apiKey` that the editor shows. Do not commit them.
4. If you changed `initialIndexSettings`, apply the settings to the live index. When the Crawler creates the index, it uses `initialIndexSettings`. After that, it does not use them again.

   ```sh
   ALGOLIA_ADMIN_KEY=... node scripts/algolia/apply-settings.mjs          # shows the changes
   ALGOLIA_ADMIN_KEY=... node scripts/algolia/apply-settings.mjs --apply  # saves them
   ```

5. Start a new crawl in the Crawler dashboard.
