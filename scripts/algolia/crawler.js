// Algolia Crawler configuration for crawler_Developer_Documentation.
//
// This file is a copy of the configuration in the Algolia Crawler editor.
// After you change it, paste it into the editor and start a new crawl.
//
// The Crawler applies initialIndexSettings only when it creates the index.
// To push changed settings to the existing index, run
// scripts/algolia/apply-settings.mjs (see the README in this folder).
//
// Each recordExtractor runs on its own, so it cannot use variables or
// functions from outside its body.
//
// Every record has these custom attributes. The site search component
// (src/theme/SearchBar) uses them for its sections and filters:
//   content_type  api | docs | cli | sdk | blog | video
//   sdk_language  go | python | typescript | powershell | angular (SDK pages)
//   api_method    GET, POST, ... or Webhook (API endpoint pages)
//   api_path      /sources/:id (API endpoint pages)
//   date, date_timestamp, author, image, tags (blog and video pages)
new Crawler({
  appId: "",
  apiKey: "",
  indexPrefix: "crawler_",
  rateLimit: 8,
  maxDepth: 10,
  maxUrls: 55000,
  startUrls: [
    "https://developer.sailpoint.com/",
    "https://developer.sailpoint.com/blog",
    "https://developer.sailpoint.com/videos",
  ],
  renderJavaScript: false,
  sitemaps: ["https://developer.sailpoint.com/sitemap.xml"],
  ignoreCanonicalTo: true,
  // The blog and video landing pages link to /blog?tag=x and /videos?tag=x.
  // Without this, the Crawler treats each tag link as a separate page.
  ignoreQueryParams: ["tag", "utm_*"],
  schedule: "every 1 day at 5:00 am",
  discoveryPatterns: ["https://developer.sailpoint.com/**"],
  exclusionPatterns: [
    "https://developer.sailpoint.com/discuss/**",
    "https://developer.sailpoint.com/*/tags/**",
    "https://developer.sailpoint.com/blog/rss.xml",
    "https://developer.sailpoint.com/blog/author/*/rss.xml",
    "https://developer.sailpoint.com/idn",
    "https://developer.sailpoint.com/idn/**",
    "https://developer.sailpoint.com/apis/legacy",
    "https://developer.sailpoint.com/apis/legacy/**",
    "https://developer.sailpoint.com/docs/api/v2026",
    "https://developer.sailpoint.com/docs/api/v2026/**",
    "https://developer.sailpoint.com/docs/api/v2025",
    "https://developer.sailpoint.com/docs/api/v2025/**",
    "https://developer.sailpoint.com/docs/api/v2024",
    "https://developer.sailpoint.com/docs/api/v2024/**",
    "https://developer.sailpoint.com/docs/api/v3",
    "https://developer.sailpoint.com/docs/api/v3/**",
    "https://developer.sailpoint.com/docs/api/beta",
    "https://developer.sailpoint.com/docs/api/beta/**",
    "https://developer.sailpoint.com/docs/tools/*/reference/v2024",
    "https://developer.sailpoint.com/docs/tools/*/reference/v2024/**",
    "https://developer.sailpoint.com/docs/tools/*/reference/v2025",
    "https://developer.sailpoint.com/docs/tools/*/reference/v2025/**",
    "https://developer.sailpoint.com/docs/tools/*/reference/v2026",
    "https://developer.sailpoint.com/docs/tools/*/reference/v2026/**",
    "https://developer.sailpoint.com/docs/tools/*/reference/v3",
    "https://developer.sailpoint.com/docs/tools/*/reference/v3/**",
    "https://developer.sailpoint.com/docs/tools/*/reference/beta",
    "https://developer.sailpoint.com/docs/tools/*/reference/beta/**",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v2024",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v2024/**",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v2025",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v2025/**",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v2026",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v2026/**",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v3",
    "https://developer.sailpoint.com/docs/tools/sdk/*/v3/**",
    "https://developer.sailpoint.com/docs/tools/sdk/*/beta",
    "https://developer.sailpoint.com/docs/tools/sdk/*/beta/**",
  ],
  actions: [
    {
      // One action for the whole site. The Crawler editor rejected a config
      // with a second action, so blog posts and videos are a branch below.
      name: "Docs",
      indexName: "Developer_Documentation",
      pathsToMatch: [
        "https://developer.sailpoint.com/**",
        "!https://developer.sailpoint.com/idn/**",
      ],
      recordExtractor: ({ url, $, helpers }) => {
        const path = url.pathname;

        // The page title for hierarchy.lvl1. The docsearch helper joins a
        // selector list and takes the first match in page order, so
        // "head > title" always won over the h1. The browser title of an
        // API page is its URL slug, such as "list-sources-v-1".
        const pageTitle =
          $("article h1").first().text().trim() ||
          $("header h1").first().text().trim() ||
          $("main h1").first().text().trim() ||
          $("head > title")
            .text()
            .replace(/\s*\|\s*SailPoint Developer Community\s*$/, "")
            .trim();

        // Front matter keywords, from <meta name="keywords">.
        const keywords = ($('meta[name="keywords"]').attr("content") || "")
          .split(",")
          .map((word) => word.trim())
          .filter(Boolean);

        // Blog posts (/blog/<slug>) and videos (/videos/<slug>).
        if (/^\/(blog|videos)(\/|$)/.test(path)) {
          // The landing pages and author pages are only lists. The Crawler
          // follows their links, but they get no records.
          if (!/^\/(blog|videos)\/[^/]+\/?$/.test(path)) return [];
          if (/^\/blog\/author(\/|$)/.test(path)) return [];

          // PostPage.tsx and VideoPage.tsx put the post text in
          // .search-post-body, with the metadata in data-search-* attributes.
          // Comments are outside that element, so they are not indexed.
          const body = $(".search-post-body").first();
          if (body.length === 0) return [];

          const isVideo = path.indexOf("/videos/") === 0;
          const date = body.attr("data-search-date") || null;
          const timestamp = date ? Math.floor(Date.parse(date) / 1000) : 0;
          const tags = (body.attr("data-search-tags") || "")
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean);
          const postExtra = {
            content_type: isVideo ? "video" : "blog",
            date: date,
            date_timestamp: Number.isFinite(timestamp) ? timestamp : 0,
            author: body.attr("data-search-author") || null,
            image: body.attr("data-search-image") || null,
            tags: tags,
            keywords: keywords,
          };

          const records = helpers.docsearch({
            recordProps: {
              lvl0: { selectors: "", defaultValue: isVideo ? "Videos" : "Blog" },
              lvl1: { selectors: "", defaultValue: pageTitle },
              // Forum posts often use h1 for their sections.
              lvl2: ".search-post-body h1, .search-post-body h2",
              lvl3: ".search-post-body h3",
              lvl4: ".search-post-body h4",
              lvl5: ".search-post-body h5",
              lvl6: ".search-post-body h6",
              content:
                ".search-post-body p, .search-post-body li, .search-post-body td",
              pageRank: "2",
            },
            aggregateContent: true,
            recordVersion: "v3",
          });

          let kept = records.filter(
            (record) => record.content && record.content.length > 20,
          );
          // A video can have no text, only the player. Keep its title record
          // so that the video is still found by its title and tags.
          if (kept.length === 0) {
            kept = records
              .filter((record) => record.type === "lvl1")
              .slice(0, 1);
          }
          return kept.map((record) => Object.assign({}, record, postExtra));
        }

        // hierarchy.lvl0 is the category that the search results show for a
        // page. Rules are checked in order and the first match wins, so more
        // specific paths must come before broader ones (for example,
        // /docs/api/nerm before /docs/api).
        const CATEGORY_RULES = [
          ["Transforms", [/^\/docs\/extensibility\/transforms(\/|$)/]],
          ["SaaS Connectivity", [/^\/docs\/connectivity(\/|$)/]],
          ["Event Triggers", [/^\/docs\/extensibility\/event-triggers(\/|$)/]],
          ["Rules", [/^\/docs\/extensibility\/rules(\/|$)/]],
          [
            "Guides",
            [/^\/docs\/guides(\/|$)/, /^\/docs\/extensibility(\/|$)/],
          ],
          ["IIQ APIs", [/^\/docs\/api\/iiq(\/|$)/]],
          [
            "IIQ",
            [/^\/docs\/iiq(\/|$)/, /^\/docs\/plugin-developer-guide(\/|$)/],
          ],
          ["Reporting", [/^\/docs\/reporting(\/|$)/]],
          ["CLI", [/^\/docs\/tools\/cli(\/|$)/]],
          [
            "Colab",
            [/^\/docs\/tools\/colab(-documentation)?(\/|$)/, /^\/colab(\/|$)/],
          ],
          // SDK landing pages and how-to guides, e.g. /docs/tools/sdk/go/paginate.
          ["SDKs", [/^\/docs\/tools\/sdk(\/[^/]+){0,2}\/?$/]],
          ["UI Development Kit", [/^\/docs\/tools\/ui-development-kit(\/|$)/]],
          ["UI Plugins", [/^\/docs\/ui-plugins(\/|$)/]],
          [
            "Community",
            [
              /^\/docs\/[^/]*code-of-conduct\/?$/,
              /^\/docs\/(community-policies|ambassador-agreement|ai-policy)\/?$/,
              /^\/(ambassadors|hack-day|decode|about-developer-relations|submit-final-project)(\/|$)/,
            ],
          ],
          ["NERM APIs", [/^\/docs\/api\/nerm(\/|$)/]],
          ["SailPoint Identity Security APIs", [/^\/docs\/api(\/|$)/]],
          // Generated SDK reference (methods and models), e.g.
          // /docs/tools/sdk/go/accessprofiles/methods/access-profiles.
          [
            "SailPoint Identity Security SDK Docs",
            [/^\/docs\/tools\/sdk\/[^/]+\/[^/]+\/.+/],
          ],
          ["Tools", [/^\/docs\/tools(\/|$)/, /^\/tools(\/|$)/]],
        ];

        const match = CATEGORY_RULES.find(([, patterns]) =>
          patterns.some((pattern) => pattern.test(path)),
        );
        const category = match ? match[0] : "Other";

        // content_type drives the sections and filters in the search bar.
        let contentType = "docs";
        if (/^\/docs\/api(\/|$)/.test(path)) contentType = "api";
        else if (/^\/docs\/tools\/cli(\/|$)/.test(path)) contentType = "cli";
        else if (/^\/docs\/tools\/sdk(\/|$)/.test(path)) contentType = "sdk";

        // The generated SDK reference repeats every API endpoint once for
        // each of the five languages, so it has about 15 SDK pages for each
        // API page. A low pageRank keeps those pages below API and guide
        // pages when the text matches equally well.
        let pageRank = 5;
        let sdkLanguage = null;
        let apiMethod = null;
        let apiPath = null;
        const sdk = path.match(
          /^\/docs\/tools\/sdk\/([^/]+)(?:\/[^/]+\/(methods|models)(?:\/|$))?/,
        );
        if (sdk) {
          sdkLanguage = sdk[1];
          if (sdk[2] === "models") pageRank = 0;
          else if (sdk[2] === "methods") pageRank = 1;
          else pageRank = 4;
        }

        // API endpoint pages show the method and path in
        // pre.openapi__method-endpoint (src/theme/ApiExplorer/MethodEndpoint).
        if (contentType === "api") {
          const endpoint = $("article pre.openapi__method-endpoint").first();
          if (endpoint.length > 0) {
            apiMethod = endpoint.find(".badge").first().text().trim() || null;
            apiPath =
              endpoint
                .find(".openapi__method-endpoint-path")
                .first()
                .text()
                .trim() || null;
            pageRank = 10;
          } else {
            // Tag overview pages and API guides, such as authentication.
            pageRank = 7;
          }
        }

        // The helper reads this same page, so removing elements here keeps
        // them out of the records.
        // Generated SDK model tables have a Notes column that holds only
        // "[optional] [readonly]". It is the last cell in each row, so
        // "td:last-child" took it in place of the Description column.
        $(".theme-doc-markdown table").each((i, table) => {
          const headers = $(table)
            .find("tr")
            .first()
            .children()
            .map((j, cell) => $(cell).text().trim())
            .get();
          const notes = headers.indexOf("Notes");
          if (notes === -1) return;
          $(table)
            .find("tr")
            .each((j, row) => {
              $(row).children().eq(notes).remove();
            });
        });
        // Text that is the same on every SDK model page.
        $(".theme-doc-markdown p")
          .filter((i, el) =>
            /^(\[Back to top\]|Import this model from the entry point of its package:)$/.test(
              $(el).text().trim(),
            ),
          )
          .remove();

        const extra = {
          content_type: contentType,
          sdk_language: sdkLanguage,
          api_method: apiMethod,
          api_path: apiPath,
          keywords: keywords,
        };

        return helpers
          .docsearch({
            recordProps: {
              lvl0: { selectors: "", defaultValue: category },
              lvl1: { selectors: "", defaultValue: pageTitle },
              // The endpoint path is an h2 too. Leave it out of the
              // hierarchy, because api_path has it.
              lvl2: "article h2:not(.openapi__method-endpoint-path)",
              lvl3: "article h3",
              lvl4: "article h4",
              lvl5: "article h5",
              lvl6: "article h6",
              // Only the page body. The rest of <article> has the breadcrumbs,
              // the mobile table of contents and the tag list.
              content:
                ".theme-doc-markdown p, .theme-doc-markdown li, .theme-doc-markdown td:last-child",
              pageRank: String(pageRank),
            },
            aggregateContent: true,
            recordVersion: "v3",
          })
          .filter((record) => record.content && record.content.length > 20)
          .map((record) => Object.assign({}, record, extra));
      },
    },
  ],
  safetyChecks: { beforeIndexPublishing: { maxLostRecordsPercentage: 100 } },
  initialIndexSettings: {
    Developer_Documentation: {
      attributesForFaceting: [
        "type",
        "lang",
        "language",
        "version",
        "docusaurus_tag",
        "content_type",
        "sdk_language",
        "hierarchy.lvl0",
      ],
      attributesToRetrieve: [
        "hierarchy",
        "content",
        "anchor",
        "url",
        "url_without_anchor",
        "type",
        "content_type",
        "sdk_language",
        "api_method",
        "api_path",
        "date",
        "author",
        "image",
        "tags",
        "keywords",
      ],
      attributesToHighlight: ["hierarchy", "content", "api_path"],
      attributesToSnippet: ["content:20"],
      camelCaseAttributes: ["hierarchy", "content"],
      // The page title matters most and the category matters least. The
      // category was first before, so a word such as "identity" or "sdk"
      // matched the category name of every SDK page equally well.
      searchableAttributes: [
        "unordered(hierarchy.lvl1)",
        "unordered(api_path)",
        "unordered(hierarchy.lvl2)",
        "unordered(hierarchy.lvl3)",
        "unordered(hierarchy.lvl4)",
        "unordered(hierarchy.lvl5)",
        "unordered(hierarchy.lvl6)",
        "content",
        "unordered(tags)",
        "unordered(keywords)",
        // A name such as "philip ellis" finds that person's posts and videos.
        "unordered(author)",
        // "get" or "post" in a query prefers endpoints with that method.
        "unordered(api_method)",
        "unordered(hierarchy.lvl0)",
      ],
      distinct: true,
      attributeForDistinct: "url_without_anchor",
      customRanking: [
        "desc(weight.pageRank)",
        "desc(weight.level)",
        "asc(weight.position)",
        "desc(date_timestamp)",
      ],
      ranking: [
        "words",
        "filters",
        "typo",
        "attribute",
        "proximity",
        "exact",
        "custom",
      ],
      highlightPreTag: '<span class="algolia-docsearch-suggestion--highlight">',
      highlightPostTag: "</span>",
      minWordSizefor1Typo: 3,
      minWordSizefor2Typos: 7,
      allowTyposOnNumericTokens: false,
      minProximity: 1,
      ignorePlurals: true,
      advancedSyntax: true,
      attributeCriteriaComputedByMinProximity: true,
      removeWordsIfNoResults: "allOptional",
    },
  },
});
