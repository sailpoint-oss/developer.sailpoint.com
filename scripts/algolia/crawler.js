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
        // The URL Tester shows only "Runtime error in one extractor". The log
        // line names the error and the line that threw it.
        try {
          const path = url.pathname;

          // The page title for hierarchy.lvl1. lvl1 accepts only selectors,
          // and the helper takes the first match in page order. So
          // "head > title" must not be in the list when the page has an h1,
          // or it always wins. The browser title of an API page is its URL
          // slug, such as "list-sources-v-1".
          const H1 = "article h1, header h1, main h1";
          const titleSelector = $(H1).length > 0 ? H1 : "head > title";
          // Without an h1, the title is used, without the site name.
          $("head > title").text(
            $("head > title")
              .text()
              .replace(/\s*\|\s*SailPoint Developer Community\s*$/, ""),
          );

          // Front matter keywords, from <meta name="keywords">. The selector
          // has no quotes: the Crawler failed with "Attribute selector didn't
          // terminate" on meta[name="keywords"].
          const keywords = ($("meta[name=keywords]").attr("content") || "")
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
            // attr() reads the first match.
            const body = $(".search-post-body");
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
                lvl1: titleSelector,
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
            {
              name: "Transforms",
              patterns: [
                /^\/docs\/extensibility\/transforms(\/|$)/,
              ],
            },
            { name: "SaaS Connectivity", patterns: [/^\/docs\/connectivity(\/|$)/] },
            {
              name: "Event Triggers",
              patterns: [
                /^\/docs\/extensibility\/event-triggers(\/|$)/,
              ],
            },
            { name: "Rules", patterns: [/^\/docs\/extensibility\/rules(\/|$)/] },
            {
              name: "Guides",
              patterns: [
                /^\/docs\/guides(\/|$)/,
                /^\/docs\/extensibility(\/|$)/,
              ],
            },
            { name: "IIQ APIs", patterns: [/^\/docs\/api\/iiq(\/|$)/] },
            {
              name: "IIQ",
              patterns: [
                /^\/docs\/iiq(\/|$)/,
                /^\/docs\/plugin-developer-guide(\/|$)/,
              ],
            },
            { name: "Reporting", patterns: [/^\/docs\/reporting(\/|$)/] },
            { name: "CLI", patterns: [/^\/docs\/tools\/cli(\/|$)/] },
            {
              name: "Colab",
              patterns: [
                /^\/docs\/tools\/colab(-documentation)?(\/|$)/,
                /^\/colab(\/|$)/,
              ],
            },
            // SDK landing pages and how-to guides, e.g. /docs/tools/sdk/go/paginate.
            { name: "SDKs", patterns: [/^\/docs\/tools\/sdk(\/[^/]+){0,2}\/?$/] },
            {
              name: "UI Development Kit",
              patterns: [
                /^\/docs\/tools\/ui-development-kit(\/|$)/,
              ],
            },
            { name: "UI Plugins", patterns: [/^\/docs\/ui-plugins(\/|$)/] },
            {
              name: "Community",
              patterns: [
                /^\/docs\/[^/]*code-of-conduct\/?$/,
                /^\/docs\/(community-policies|ambassador-agreement|ai-policy)\/?$/,
                /^\/(ambassadors|hack-day|decode|about-developer-relations|submit-final-project)(\/|$)/,
              ],
            },
            { name: "NERM APIs", patterns: [/^\/docs\/api\/nerm(\/|$)/] },
            {
              name: "SailPoint Identity Security APIs",
              patterns: [
                /^\/docs\/api(\/|$)/,
              ],
            },
            // Generated SDK reference (methods and models), e.g.
            // /docs/tools/sdk/go/accessprofiles/methods/access-profiles.
            {
              name: "SailPoint Identity Security SDK Docs",
              patterns: [
                /^\/docs\/tools\/sdk\/[^/]+\/[^/]+\/.+/,
              ],
            },
            { name: "Tools", patterns: [/^\/docs\/tools(\/|$)/, /^\/tools(\/|$)/] },
          ];

          let category = "Other";
          for (const rule of CATEGORY_RULES) {
            if (rule.patterns.some((pattern) => pattern.test(path))) {
              category = rule.name;
              break;
            }
          }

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
            const endpoint = "article pre.openapi__method-endpoint";
            if ($(endpoint).length > 0) {
              apiMethod = $(endpoint + " .badge").text().trim() || null;
              apiPath =
                $(endpoint + " .openapi__method-endpoint-path").text().trim() ||
                null;
              pageRank = 10;
              // The endpoint path is an h2. api_path has it, so it is not a
              // heading in the hierarchy. A :not() selector in lvl2 failed in
              // the Crawler with "Attribute selector didn't terminate".
              $(endpoint + " .openapi__method-endpoint-path").remove();
            } else {
              // Tag overview pages and API guides, such as authentication.
              pageRank = 7;
            }
          }

          // The helper reads this same page, so removing elements here keeps
          // them out of the records. This text is the same on every SDK
          // model page.
          $(".theme-doc-markdown p")
            .filter((i, el) =>
              /^(\[Back to top\]|Import this model from the entry point of its package:)$/.test(
                $(el).text().trim(),
              ),
            )
            .remove();

          // Only the page body. The rest of <article> has the breadcrumbs,
          // the mobile table of contents and the tag list. Generated SDK
          // model tables have the columns Name, Type, Description and Notes.
          // Notes holds only "[optional] [readonly]", so model pages take the
          // third column. Other tables take the last column.
          const isModel = Boolean(sdk && sdk[2] === "models");
          const contentSelector = isModel
            ? ".theme-doc-markdown p, .theme-doc-markdown li, .theme-doc-markdown td:nth-child(3)"
            : ".theme-doc-markdown p, .theme-doc-markdown li, .theme-doc-markdown td:last-child";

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
                lvl1: titleSelector,
                lvl2: "article h2",
                lvl3: "article h3",
                lvl4: "article h4",
                lvl5: "article h5",
                lvl6: "article h6",
                content: contentSelector,
                pageRank: String(pageRank),
              },
              aggregateContent: true,
              recordVersion: "v3",
            })
            .filter((record) => record.content && record.content.length > 20)
            .map((record) => Object.assign({}, record, extra));
        } catch (error) {
          console.log("recordExtractor error:", error && error.stack ? error.stack : String(error));
          throw error;
        }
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
