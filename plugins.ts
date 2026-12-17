const {createApiPageMD} = require('./createApiPageMD');
import clsx from 'clsx';
import apiLabels from './api-labels';
import apiRedirectsPlugin from './api-redirects-plugin';
import discourseContentPlugin from './discourse-content-plugin';
import llmsGeneratedIndexPlugin from './llms-generated-index-plugin';

/**
 * Reads the filter metadata for the ISC API sidebar from one operation:
 * the `x-sailpoint-labels` extension, `deprecated: true`, and the
 * `X-SailPoint-Experimental` header parameter.
 */
// Labels from x-sailpoint-labels that the site shows. Edit api-labels.ts to
// allow a new one. The map key is the lower-case name.
const allowedLabelNames = new Map(
  apiLabels.map(({name}) => [name.toLowerCase(), name]),
);
const warnedLabels = new Set<string>();

function warnUnknownLabel(label: string, operationId?: string): void {
  if (warnedLabels.has(label)) return;
  warnedLabels.add(label);
  console.warn(
    `[api-labels] Ignored x-sailpoint-labels value "${label}"` +
      (operationId ? ` (first seen on ${operationId})` : '') +
      '. To show it on the site, add it to api-labels.ts.',
  );
}

function getApiFilterProps(api: any): {
  labels: string[];
  deprecated: boolean;
  experimental: boolean;
} {
  const rawLabels = api?.['x-sailpoint-labels'];
  const labels: string[] = [];
  if (Array.isArray(rawLabels)) {
    for (const rawLabel of rawLabels) {
      if (typeof rawLabel !== 'string' || rawLabel.trim() === '') continue;
      const label = allowedLabelNames.get(rawLabel.trim().toLowerCase());
      if (label) {
        if (!labels.includes(label)) labels.push(label);
      } else {
        warnUnknownLabel(rawLabel.trim(), api?.operationId);
      }
    }
  }
  return {
    labels,
    deprecated: !!api?.deprecated,
    experimental: !!api?.parameters?.find(
      (param: any) => param?.name === 'X-SailPoint-Experimental',
    ),
  };
}

function labelSlug(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
}

const pluginConfig = [
  [apiRedirectsPlugin, {}],
  [discourseContentPlugin, {}],
  [
    function disableExpensiveBundlerOptimizationPlugin() {
      return {
        name: 'disable-expensive-bundler-optimizations',
        configureWebpack(config, isServer) {
          return {
            optimization: {
              // See https://github.com/facebook/docusaurus/discussions/11199
              concatenateModules: false,
            },
            resolve: {
              fallback: {
                // postman-code-generators uses Node's `path` module, which is
                // not available in the browser. Polyfill it so Rspack can bundle it.
                path: require.resolve('path-browserify'),
              },
            },
          };
        },
      };
    },
    {},
  ],
  [
    '@writechoice/docusaurus-plugin-llms-txt',
    {
      description:
        'Documentation, API references, SDKs, and guides for building on SailPoint Identity Security, IdentityIQ, and Non-Employee Risk Management.',
    },
  ],
  [llmsGeneratedIndexPlugin, {}],
  [
    '@docusaurus/plugin-google-tag-manager',
    {
      containerId: 'GTM-KB3S9VMT',
    },
  ],
  [
    '@docusaurus/plugin-client-redirects',
    {
      redirects: [
        {
          to: '/',
          from: ['/conf', '/developerdays', '/developerdays/agenda'],
        },
        {
          to: '/ambassadors',
          from: ['/ambassador-program', '/ambassador'],
        },
        {
          to: '/docs/ai-policy',
          from: ['/ai-policy'],
        },
        {
          to: '/docs/tools/ui-development-kit',
          from: ['/docs/tools/community-toolbox', '/idn/tools/community-toolbox'],
        },
      ],
      createRedirects(existingPath) {
        if (existingPath.startsWith('/docs')) {
          return [existingPath.replace('/docs', '/idn')];
        }

        return undefined; // Return a falsy value: no redirect created
      },
    },
  ],
  [
    'docusaurus-plugin-openapi-docs',
    {
      id: 'isc-api',
      docsPluginId: 'isc',
      config: {
        isc_versioned: {
          specPath: 'static/api-specs/idn/sailpoint-api.yaml',
          outputDir: 'docs/api/',
          sidebarOptions: {
            groupPathsBy: 'tag',
            categoryLinkSource: 'tag',
            sidebarGenerators: {
              createDocItem(item, {sidebarOptions: {customProps}, basePath}) {
                const sidebar_label = item.frontMatter.sidebar_label;
                const title = item.title;
                const id =
                  item.type === 'schema' ? `schemas/${item.id}` : item.id;
                const versionMatch = id.match(/v-(\d+)$/);
                const versionClass = versionMatch
                  ? `menu__list-item--v${versionMatch[1]}`
                  : null;
                const apiFilter =
                  item.type === 'api' ? getApiFilterProps(item.api) : undefined;
                const className =
                  item.type === 'api'
                    ? clsx(
                        {
                          'menu__list-item--deprecated': apiFilter?.deprecated,
                          'menu__list-item--experimental':
                            apiFilter?.experimental,
                          'api-method': !!item.api.method,
                        },
                        (apiFilter?.labels ?? []).map(
                          (label) =>
                            `menu__list-item--label-${labelSlug(label)}`,
                        ),
                        item.api.method,
                        versionClass,
                      )
                    : clsx(
                        {
                          'menu__list-item--deprecated': item.schema.deprecated,
                        },
                        'schema',
                        versionClass,
                      );
                return {
                  type: 'doc' as const,
                  id:
                    basePath === '' || undefined
                      ? `${id}`
                      : `${basePath}/${id}`,
                  label: (sidebar_label as string) ?? title ?? id,
                  key: id + '-' + title.toLowerCase().replace(/ /g, '-'),
                  customProps: apiFilter
                    ? {...(customProps ?? {}), apiFilter}
                    : customProps,
                  className: className ? className : undefined,
                };
              },
            },
          },
          version: 'v1',
          label: 'v1',
          downloadUrl:
            'https://github.com/sailpoint-oss/api-specs/releases/latest/download/deref-sailpoint-api.yaml',
          baseUrl: '/docs/api',
          template: 'api.mustache',
          markdownGenerators: {
            createApiPageMD,
          }
        },
      },
    },
  ],
  [
    'docusaurus-plugin-openapi-docs',
    {
      id: 'iiq-api',
      docsPluginId: 'iiq',
      config: {
        iiq: {
          specPath: 'static/api-specs/iiq/sailpoint-api.iiq.yaml',
          outputDir: 'docs/api/iiq',
          downloadUrl:
            'https://raw.githubusercontent.com/sailpoint-oss/api-specs/main/iiq/sailpoint-api.iiq.yaml',
          sidebarOptions: {
            groupPathsBy: 'tag',
            categoryLinkSource: 'tag',
          },
          template: 'api.mustache',
        },
      },
    },
  ],
  [
    'docusaurus-plugin-openapi-docs',
    {
      id: 'nerm-api',
      docsPluginId: 'nerm',
      config: {
        nerm_versioned: {
          version: 'v2025', // The default version shown
          label: 'v2025',
          specPath: 'static/api-specs/nerm/v2025/v2025.yaml',
          outputDir: 'docs/api/nerm/v2025',
          downloadUrl:
            'https://github.com/sailpoint-oss/api-specs/releases/latest/download/deref-sailpoint-api.nerm.v2025.yaml',
          baseUrl: '/docs/api/nerm/v2025',
          sidebarOptions: {
            groupPathsBy: 'tag',
            categoryLinkSource: 'tag',
            sidebarGenerators: {
              createDocItem(item, {sidebarOptions: {customProps}, basePath}) {
                const sidebar_label = item.frontMatter.sidebar_label;
                const title = item.title;
                const id =
                  item.type === 'schema' ? `schemas/${item.id}` : item.id;
                const versionMatch = id.match(/v-(\d+)$/);
                const versionClass = versionMatch
                  ? `menu__list-item--v${versionMatch[1]}`
                  : null;
                const className =
                  item.type === 'api'
                    ? clsx(
                        {
                          'menu__list-item--deprecated': item.api.deprecated,
                          'menu__list-item--experimental':
                            !!item.api.parameters?.find(
                              (header) =>
                                header.name === 'X-SailPoint-Experimental',
                            ),
                          'api-method': !!item.api.method,
                        },
                        item.api.method,
                        versionClass,
                      )
                    : clsx(
                        {
                          'menu__list-item--deprecated': item.schema.deprecated,
                        },
                        'schema',
                        versionClass,
                      );
                return {
                  type: 'doc' as const,
                  id:
                    basePath === '' || undefined
                      ? `${id}`
                      : `${basePath}/${id}`,
                  label: (sidebar_label as string) ?? title ?? id,
                  key: id + '-' + title.toLowerCase().replace(/ /g, '-'),
                  customProps: customProps,
                  className: className ? className : undefined,
                };
              },
            },
          },
          template: 'api.mustache',
          versions: {
            v1: {
              label: 'v1',
              specPath: 'static/api-specs/nerm/openapi.yaml',
              outputDir: 'docs/api/nerm/v1',
              baseUrl: '/docs/api/nerm/v1',
              downloadUrl:
                'https://github.com/sailpoint-oss/api-specs/releases/latest/download/deref-sailpoint-api.nerm.yaml',
            },
          },
        },
      },
    },
  ],
];

export default pluginConfig;
