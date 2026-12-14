/**
 * Tests for the record extractors in crawler.js.
 *
 *   node --test scripts/algolia/crawler.test.mjs
 *
 * The Crawler's helpers.docsearch is not available outside Algolia, so a
 * stand-in returns fixed records and keeps the recordProps that it got.
 * The tests check what crawler.js adds: categories, content types, ranks,
 * API endpoint data and blog and video metadata.
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {load} from 'cheerio';
import {loadCrawlerConfig} from './load-config.mjs';

const config = loadCrawlerConfig();
const action = (name) => config.actions.find((a) => a.name === name);

function run(actionName, path, html, records) {
  let props = null;
  const helpers = {
    docsearch: ({recordProps}) => {
      props = recordProps;
      return (
        records ?? [
          {type: 'lvl1', content: 'Long enough content for the length filter.', url: `https://developer.sailpoint.com${path}`},
          {type: 'content', content: 'short', url: `https://developer.sailpoint.com${path}`},
        ]
      );
    },
  };
  const out = action(actionName).recordExtractor({
    url: new URL(`https://developer.sailpoint.com${path}`),
    $: load(html),
    helpers,
  });
  return {out, props};
}

const docPage = '<html><body><article><h1>Title</h1><p>Text</p></article></body></html>';

test('docs pages get a category, a content type and a rank', () => {
  const cases = [
    ['/docs/api/authentication', 'SailPoint Identity Security APIs', 'api', '7'],
    ['/docs/api/nerm/v2025/list-users', 'NERM APIs', 'api', '7'],
    ['/docs/api/iiq/get-users', 'IIQ APIs', 'api', '7'],
    ['/docs/iiq/getting-started', 'IIQ', 'docs', '5'],
    ['/docs/tools/cli/transforms', 'CLI', 'cli', '5'],
    ['/docs/extensibility/transforms/operations/concat', 'Transforms', 'docs', '5'],
    ['/docs/guides/authentication', 'Guides', 'docs', '5'],
    ['/docs/tools/sdk/go/pagination', 'SDKs', 'sdk', '4'],
    ['/docs/tools/sdk/go/accessprofiles/methods/access-profiles', 'SailPoint Identity Security SDK Docs', 'sdk', '1'],
    ['/docs/tools/sdk/python/access-profiles/models/access-profile', 'SailPoint Identity Security SDK Docs', 'sdk', '0'],
    ['/ambassadors', 'Community', 'docs', '5'],
  ];
  for (const [path, category, type, rank] of cases) {
    const {out, props} = run('Docs', path, docPage);
    assert.equal(props.lvl0.defaultValue, category, path);
    assert.equal(props.pageRank, rank, path);
    assert.equal(out.length, 1, `${path}: the short record is dropped`);
    assert.equal(out[0].content_type, type, path);
  }
});

test('SDK pages get their language', () => {
  const {out} = run('Docs', '/docs/tools/sdk/powershell/passwordmanagement/methods/password-management', docPage);
  assert.equal(out[0].sdk_language, 'powershell');
  const other = run('Docs', '/docs/guides/authentication', docPage);
  assert.equal(other.out[0].sdk_language, null);
});

test('API endpoint pages get their method and path', () => {
  const html = `<html><body><article>
    <h1 class="openapi__heading">List access profiles</h1>
    <pre class="openapi__method-endpoint"><span class="badge badge--primary">GET</span> <h2 class="openapi__method-endpoint-path">/access-profiles/:id</h2></pre>
    <p>Use this API to list access profiles.</p>
  </article></body></html>`;
  const {out, props} = run('Docs', '/docs/api/list-access-profiles-v-1', html);
  assert.equal(out[0].api_method, 'GET');
  assert.equal(out[0].api_path, '/access-profiles/:id');
  assert.equal(props.pageRank, '10');
  // The endpoint path must not become a heading in the hierarchy.
  const $ = load(html);
  assert.equal($(props.lvl2).length, 0);
});

test('event trigger pages get Webhook and no path', () => {
  const html = `<html><body><article><h1>Account created</h1>
    <pre class="openapi__method-endpoint"><span class="badge badge--secondary">Webhook</span> </pre></article></body></html>`;
  const {out} = run('Docs', '/docs/api/account-created-event', html);
  assert.equal(out[0].api_method, 'Webhook');
  assert.equal(out[0].api_path, null);
});

const postHtml = (attrs = '') => `<html><body>
  <header><h1>Build a connector</h1></header>
  <div class="search-post-body" data-search-date="2026-11-02T10:00:00.000Z" data-search-author="Ada Lovelace"
       data-search-image="https://example.com/hero.png" data-search-tags="isc,connectors" ${attrs}>
    <h1>Step one</h1><p>Some text</p>
  </div>
  <section><h2>Discussion</h2><article><p>A comment</p></article></section>
</body></html>`;

test('blog posts are indexed with their metadata', () => {
  const {out, props} = run('Docs', '/blog/build-a-connector', postHtml());
  assert.equal(props.lvl0.defaultValue, 'Blog');
  assert.equal(out.length, 1);
  assert.deepEqual(
    {...out[0], type: undefined, content: undefined, url: undefined},
    {
      type: undefined,
      content: undefined,
      url: undefined,
      content_type: 'blog',
      date: '2026-11-02T10:00:00.000Z',
      date_timestamp: 1793613600,
      author: 'Ada Lovelace',
      image: 'https://example.com/hero.png',
      tags: ['isc', 'connectors'],
      keywords: [],
    },
  );
  // Comments are not part of the content.
  const $ = load(postHtml());
  assert.equal($(props.content).text().includes('A comment'), false);
  assert.equal($(props.lvl2).first().text(), 'Step one');
});

test('videos are indexed, and a video with no text keeps its title record', () => {
  const records = [
    {type: 'lvl1', content: null},
    {type: 'lvl2', content: null},
  ];
  const {out, props} = run('Docs', '/videos/intro-to-workflows', postHtml(), records);
  assert.equal(props.lvl0.defaultValue, 'Videos');
  assert.equal(out.length, 1);
  assert.equal(out[0].type, 'lvl1');
  assert.equal(out[0].content_type, 'video');
});

test('pages without a post body make no blog records', () => {
  const {out} = run('Docs', '/blog/author/ada', docPage);
  assert.deepEqual(out, []);
});

test('landing and author pages make no records, and there is one action', () => {
  assert.equal(config.actions.length, 1);
  const post = postHtml();
  for (const path of ['/blog', '/blog/', '/videos', '/blog/author/ada', '/blog/author/ada/']) {
    assert.deepEqual(run('Docs', path, post).out, [], path);
  }
  assert.ok(config.ignoreQueryParams.includes('tag'));
});

test('every custom attribute is retrieved by searches', () => {
  const settings = config.initialIndexSettings.Developer_Documentation;
  for (const attr of ['content_type', 'sdk_language', 'api_method', 'api_path', 'date', 'author', 'image', 'tags']) {
    assert.ok(settings.attributesToRetrieve.includes(attr), attr);
  }
  for (const attr of ['content_type', 'sdk_language']) {
    assert.ok(settings.attributesForFaceting.includes(attr), attr);
  }
});

function extract(path, html) {
  const $ = load(html);
  let props = null;
  const out = action('Docs').recordExtractor({
    url: new URL(`https://developer.sailpoint.com${path}`),
    $,
    helpers: {docsearch: ({recordProps}) => ((props = recordProps), [{type: 'lvl1', content: 'x'.repeat(30)}])},
  });
  return {$, props, out, title: $(props.lvl1).first().text()};
}

test('the title is the h1, not the browser title', () => {
  const html =
    '<html><head><title>list-sources-v-1 | SailPoint Developer Community</title>' +
    '<meta name="keywords" content="sources, connectors"></head>' +
    '<body><article><h1 class="openapi__heading">List sources</h1><p>Text</p></article></body></html>';
  const {title, out} = extract('/docs/api/list-sources-v-1', html);
  assert.equal(title, 'List sources');
  assert.deepEqual(out[0].keywords, ['sources', 'connectors']);

  // Without an h1, the browser title is used without the site name.
  const noH1 = '<html><head><title>Hack Day | SailPoint Developer Community</title></head><body><p>x</p></body></html>';
  assert.equal(extract('/hack-day', noH1).title, 'Hack Day');
});

// The Crawler's types allow the { selectors, defaultValue } form only for
// lvl0. Any other form made the helper throw on every page.
test('lvl1 to lvl6 and content are plain selectors', () => {
  const pages = [
    ['/docs/api/list-sources-v-1', '<html><body><article><h1>T</h1></article></body></html>'],
    ['/blog/a-post', '<html><body><header><h1>T</h1></header><div class="search-post-body"><p>x</p></div></body></html>'],
  ];
  for (const [path, html] of pages) {
    const {props} = extract(path, html);
    for (const key of ['lvl1', 'lvl2', 'lvl3', 'lvl4', 'lvl5', 'lvl6', 'content']) {
      const value = props[key];
      assert.ok(typeof value === 'string' || Array.isArray(value), `${path} ${key}`);
    }
  }
});

test('author, keywords and api_method are searchable', () => {
  const searchable = config.initialIndexSettings.Developer_Documentation.searchableAttributes;
  for (const name of ['author', 'keywords', 'api_method']) {
    assert.ok(searchable.includes(`unordered(${name})`), name);
  }
});

test('SDK model pages index the Description column, not Notes or boilerplate', () => {
  const html =
    '<html><body><article><nav class="theme-doc-breadcrumbs"><ul><li>Documentation</li></ul></nav>' +
    '<div class="theme-doc-markdown"><h1>Account</h1>' +
    '<p>Import this model from the entry point of its package:</p>' +
    '<table><tr><th>Name</th><th>Type</th><th>Description</th><th>Notes</th></tr>' +
    '<tr><td>id</td><td>str</td><td>System-generated unique ID</td><td>[optional] [readonly]</td></tr></table>' +
    '<p>[Back to top]</p></div>' +
    '<footer><ul><li class="tag">SDK Software Development Kit</li></ul></footer></article></body></html>';
  const $ = load(html);
  let props = null;
  action('Docs').recordExtractor({
    url: new URL('https://developer.sailpoint.com/docs/tools/sdk/python/accounts/models/account'),
    $,
    helpers: {docsearch: ({recordProps}) => ((props = recordProps), [])},
  });
  const text = $(props.content).map((i, el) => $(el).text()).get();
  assert.deepEqual(text, ['System-generated unique ID']);
});
