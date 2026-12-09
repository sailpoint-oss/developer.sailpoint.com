import { ThemeConfig } from '@docusaurus/preset-classic';
import { Config } from '@docusaurus/types';
import 'dotenv/config';
import { themes } from 'prism-react-renderer';

const lightCodeTheme = themes.github;
const darkCodeTheme = themes.dracula;

import footer from './footer';
import navbar from './navbar';
import plugins from './plugins';

const baseUrl = '/';

const config: Config = {
  future: {
    v4: true,
    faster: true,
  },
  title: 'SailPoint Developer Community',
  tagline:
    'The SailPoint Developer Community has everything you need to build, extend, and automate scalable identity solutions.',
  url: 'https://developer.sailpoint.com',
  baseUrl,
  favicon: 'img/SailPoint-Logo-Icon.ico',
  onBrokenLinks: 'throw',
  onDuplicateRoutes: 'throw',
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  clientModules: [
    require.resolve('./src/clientModules/gtmDataLayer.ts'),
    require.resolve('./src/clientModules/pendo.ts'),
  ],

  scripts: [
    {
      src: 'https://code.jquery.com/jquery-3.7.1.min.js',
      async: true,
    },
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          editUrl:
            'https://github.com/sailpoint-oss/developer.sailpoint.com/edit/main/',
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          sidebarCollapsible: true,
          sidebarPath: require.resolve('./sidebars.js'),
          docItemComponent: '@theme/ApiItem', // Derived from docusaurus-theme-openapi
        },
        // The site has a fully custom `/blog` (discourse-content-plugin.ts) backed by
        // its own components — the built-in blog plugin's content isn't used, and
        // leaving it enabled makes it generate its own empty index page at the same
        // `/blog` route, which collides with the custom page under onDuplicateRoutes: 'throw'.
        blog: false,
        // The release notes need a login and have a noindex robots tag
        // (src/components/release-notes/LoginGate.tsx). Keep them out of the
        // sitemap, so search engines do not get them as URLs to crawl.
        sitemap: {
          ignorePatterns: ['/release-notes/**'],
        },
        theme: {
          customCss: [
            require.resolve('@fortawesome/fontawesome-free/css/all.min.css'),
            require.resolve('./src/css/custom.css'),
          ],
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/SailPoint-Developer-Community-Lockup.png',  // your default OG image
    metadata: [
      // HTML
      { name: 'description', content: 'The SailPoint Developer Community has everything you need to build, extend, and automate scalable identity solutions.' },

      // Open Graph
      { property: 'og:url', content: 'https://developer.sailpoint.com' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'SailPoint Developer Community' },
      { property: 'og:description', content: 'The SailPoint Developer Community has everything you need to build, extend, and automate scalable identity solutions.' },
      { property: 'og:image', content: 'https://developer.sailpoint.com/img/SailPoint-Logo-OG.png' },

      // Twitter
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:domain', content: 'developer.sailpoint.com' },
      { name: 'twitter:url', content: 'https://developer.sailpoint.com' },
      { name: 'twitter:title', content: 'SailPoint Developer Community' },
      { name: 'twitter:description', content: 'The SailPoint Developer Community has everything you need to build, extend, and automate scalable identity solutions.' },
      { name: 'twitter:image', content: 'https://developer.sailpoint.com/img/SailPoint-Logo-OG.png' },

      // Content Security Policy
      { 'http-equiv': 'Content-Security-Policy', content: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://code.jquery.com https://www.googletagmanager.com https://cdn.jsdelivr.net https://cdn.cookielaw.org https://googleads.g.doubleclick.net https://cdn.pendo.io https://content-5683840649003008.static.pendo.io https://app.pendo.io data:; style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://p.typekit.net https://use.typekit.net https://fonts.googleapis.com https://cdn.pendo.io https://content-5683840649003008.static.pendo.io https://app.pendo.io; img-src 'self' data: https: http:; font-src 'self' data: https://cdn.jsdelivr.net https://use.typekit.net https://cdnjs.cloudflare.com https://fonts.gstatic.com https://cdn.pendo.io; connect-src 'self' http://localhost:3000 https://nug87yusrg.execute-api.us-east-1.amazonaws.com https://*.algolia.net https://*.algolianet.com https://www.googletagmanager.com https://www.google.com https://analytics.google.com https://developer.sailpoint.com https://cdn.cookielaw.org https://stats.g.doubleclick.net https://googleads.g.doubleclick.net https://*.api.identitynow.com https://*.api.identitynow-demo.com https://app.pendo.io https://data.pendo.io https://content-5683840649003008.static.pendo.io; frame-src 'self' https://www.googletagmanager.com https://www.youtube.com https://play.vidyard.com https://app.pendo.io https://portal.pendo.io; worker-src 'self' blob:;" },
    ],
    algolia: {
      appId: 'TB01H1DFAM',
      apiKey: process.env.ALGOLIA_SEARCH_KEY || 'dummy-key',
      indexName: 'crawler_Developer_Documentation',
      searchPagePath: false,
      placeholder: 'Search the Developer Community',
      contextualSearch: false,
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: true,
      },
    },
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    announcementBar: {
      id: 'newAnnouncement3',
      isCloseable: true,
      content:
        'our latest announcement in the SailPoint Developer Community Forum: <a target="_blank" rel="noopener noreferrer" href="https://developer.sailpoint.com/discuss/t/the-developer-community-colab-a-new-way-to-find-build-and-collaborate-on-extensibility-solutions/18847">Announcing the Developer Community CoLab!</a> 🎉',
    },
    navbar: navbar,
    footer: footer,
    prism: {
      theme: lightCodeTheme,
      darkTheme: darkCodeTheme,
      additionalLanguages: [
        'http',
        'java',
        'ruby',
        'php',
        'csharp',
        'powershell',
        'bash',
        'go',
        'python',
        'json',
      ],
    },
    mermaid: {
      options: {
        securityLevel: 'loose',
        flowchart: {
          htmlLabels: true,
        },
        er: {
          layoutDirection: 'RL',
        },
      },
    },
  } as ThemeConfig,

  plugins: plugins,

  markdown: {
    mermaid: true,
    // future.v4 disables MDX v1 compat (HTML comments, `:::type Title` admonitions,
    // `{#id}` heading IDs) by default as of Docusaurus 3.10. Existing docs content
    // still relies on that legacy syntax, so keep it enabled explicitly rather than
    // migrating every file as part of this version bump.
    mdx1Compat: {
      comments: true,
      admonitions: true,
      headingIds: true,
    },
    hooks: {
      onBrokenMarkdownLinks: 'throw'
    }
  },

  themes: [
    'docusaurus-theme-openapi-docs',
    '@docusaurus/theme-mermaid',
    '@writechoice/docusaurus-theme-llms-txt',
  ],

  customFields: {
    // The forum address. See DISCOURSE_BASE in src/components/community/types.ts.
    DISCOURSE_URL: process.env.DISCOURSE_URL || 'https://developer.sailpoint.com/discuss',
    PENDO_API_KEY: process.env.PENDO_API_KEY || '',
    AUTH_USERNAME: process.env.AUTH_USERNAME || '',
    AUTH_PASSWORD: process.env.AUTH_PASSWORD || '',
    ENDPOINT_OVERRIDE: process.env.ENDPOINT_OVERRIDE || '',
    SAMPLE_TABLE: process.env.SAMPLE_TABLE || '',
    SECRET_MESSAGE: process.env.SECRET_MESSAGE || '',
    // A set CMS_APP_API_ENDPOINT wins in development too, so a local site can
    // use a deployed API (scripts/test-auth-local.sh).
    CMS_APP_API_ENDPOINT:
      process.env.CMS_APP_API_ENDPOINT ||
      (process.env.NODE_ENV === 'development' ? 'http://localhost:3000/' : ''),
  },
};

export default config;