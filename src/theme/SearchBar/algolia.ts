/**
 * Queries for the site search. This calls the Algolia REST API with fetch, so
 * the site does not need an Algolia client package.
 *
 * The index is made by scripts/algolia/crawler.js. Every record has a
 * content_type (api, docs, cli, sdk, blog or video), and the sections below
 * filter on it.
 */

export type SectionId = 'api' | 'docs' | 'cli' | 'sdk' | 'blog' | 'video';

export interface Section {
  id: SectionId;
  label: string;
  icon: string;
  /** Number of results that the "All" view shows for this section. */
  preview: number;
}

/**
 * The order of the sections in the "All" view. APIs come first because
 * most searches on the site are for an endpoint (DEVREL-3571).
 */
export const SECTIONS: Section[] = [
  {id: 'api', label: 'APIs', icon: 'fa-solid fa-code', preview: 5},
  {id: 'docs', label: 'Docs', icon: 'fa-solid fa-book', preview: 5},
  {id: 'cli', label: 'CLI', icon: 'fa-solid fa-terminal', preview: 3},
  {id: 'sdk', label: 'SDKs', icon: 'fa-solid fa-cubes', preview: 3},
  {id: 'blog', label: 'Blog', icon: 'fa-solid fa-newspaper', preview: 3},
  {id: 'video', label: 'Videos', icon: 'fa-solid fa-circle-play', preview: 3},
];

export const SDK_LANGUAGES: {id: string; label: string}[] = [
  {id: 'go', label: 'Go'},
  {id: 'python', label: 'Python'},
  {id: 'typescript', label: 'TypeScript'},
  {id: 'powershell', label: 'PowerShell'},
  {id: 'angular', label: 'Angular'},
];

export const PAGE_SIZE = 20;

// Algolia puts these around matched words. highlight() turns them into <mark>.
const PRE = '__sp_hl__';
const POST = '__/sp_hl__';

interface Highlighted {
  value: string;
}

export interface Hit {
  objectID: string;
  url: string;
  type?: string;
  content?: string | null;
  content_type?: SectionId;
  sdk_language?: string;
  api_method?: string;
  api_path?: string;
  date?: string;
  author?: string;
  image?: string;
  tags?: string[];
  hierarchy: Record<string, string | null>;
  _highlightResult?: {
    hierarchy?: Record<string, Highlighted>;
    api_path?: Highlighted;
  };
  _snippetResult?: {content?: Highlighted};
}

export interface Result {
  hits: Hit[];
  nbHits: number;
  page: number;
  nbPages: number;
  facets?: Record<string, Record<string, number>>;
}

export interface SearchConfig {
  appId: string;
  apiKey: string;
  indexName: string;
}

export interface Query {
  query: string;
  section?: SectionId;
  sdkLanguage?: string;
  hitsPerPage: number;
  page?: number;
  facets?: string[];
}

function filtersFor(q: Query): string | undefined {
  const filters: string[] = [];
  if (q.section) filters.push(`content_type:${q.section}`);
  if (q.section === 'sdk' && q.sdkLanguage) filters.push(`sdk_language:${q.sdkLanguage}`);
  return filters.length ? filters.join(' AND ') : undefined;
}

function paramsFor(q: Query): string {
  const params: Record<string, string> = {
    query: q.query,
    hitsPerPage: String(q.hitsPerPage),
    page: String(q.page ?? 0),
    attributesToSnippet: JSON.stringify(['content:24']),
    snippetEllipsisText: '…',
    highlightPreTag: PRE,
    highlightPostTag: POST,
    clickAnalytics: 'false',
    analyticsTags: JSON.stringify(['site-search', q.section ?? 'all']),
  };
  const filters = filtersFor(q);
  if (filters) params.filters = filters;
  if (q.facets) params.facets = JSON.stringify(q.facets);
  return new URLSearchParams(params).toString();
}

/** Runs several queries in one request. The results are in the same order. */
export async function search(
  config: SearchConfig,
  queries: Query[],
  signal?: AbortSignal,
): Promise<Result[]> {
  const res = await fetch(`https://${config.appId}-dsn.algolia.net/1/indexes/*/queries`, {
    method: 'POST',
    signal,
    headers: {
      'X-Algolia-Application-Id': config.appId,
      'X-Algolia-API-Key': config.apiKey,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      requests: queries.map((q) => ({indexName: config.indexName, params: paramsFor(q)})),
    }),
  });
  if (!res.ok) throw new Error(`Search failed with HTTP ${res.status}.`);
  const body = (await res.json()) as {results: Result[]};
  return body.results;
}

const ESCAPES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

/**
 * Makes safe HTML from an Algolia highlight value. The text is escaped first,
 * and only then do the highlight markers become <mark> elements.
 */
export function highlight(value: string | null | undefined): string {
  if (!value) return '';
  return value
    .replace(/[&<>"']/g, (c) => ESCAPES[c])
    .split(PRE)
    .join('<mark>')
    .split(POST)
    .join('</mark>');
}

/** Makes a site URL relative, so that results also work on localhost. */
export function sitePath(url: string): string {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'developer.sailpoint.com') {
      return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    }
  } catch {
    // Not an absolute URL. Use it as it is.
  }
  return url;
}
