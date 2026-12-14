import React, {useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import Layout from '@theme/Layout';
import CommunityTheme from '../community/CommunityTheme';
import {DISCOURSE_BASE} from '../community/types';
import ChangeItem, {KindBadge} from './ChangeItem';
import {ReleaseFeedContext} from './feed';
import LoginGate from './LoginGate';
import SubscribeButton from './SubscribeButton';
import {matchesWords, searchWords, useSearchHighlight} from './search';
import type {ChangeKind, IndexedChange, ReleaseFeed, ReleaseFeedKey, ReleaseSummary} from './types';
import {formatReleaseDate, KIND_LABELS, KINDS, versionsText} from './types';
import Versions from './Versions';
import shared from '../shared/styles.module.css';
import landing from '../shared/landing.module.css';
import styles from './releaseNotes.module.css';

/**
 * The landing page of a release notes feed, for example /release-notes/saas
 * or /release-notes/virtual-appliance. The discourse-content plugin splits every note into
 * changes (one table row each). This page searches and filters the changes
 * of all releases:
 *
 *   - a text search in the products, issue IDs and descriptions, and in
 *     the versions of the release (VA notes: "ccg 1354", "va 2.41"),
 *   - the kind of change (new feature, enhancement, fix),
 *   - the product and the product area,
 *   - the year.
 *
 * The filters live in the URL (?q=workday&type=fix&product=Connectivity&year=2026),
 * so readers can share a filtered list and note pages can link to one.
 *
 * The static HTML holds the newest releases (`latest`). When the page opens,
 * it loads the changes of every release (release-notes-<feed>-changes.json).
 */

/** Releases on the page before "Load more" when there is no filter. */
const RELEASE_PAGE = 5;
/** Changes on the page before "Load more" when a filter is on. */
const CHANGE_PAGE = 40;

type View = 'changes' | 'releases';

interface Filters {
  query: string;
  kinds: ChangeKind[];
  product: string;
  area: string;
  year: string;
  view: View;
}

function readFilters(search: string): Omit<Filters, 'query'> {
  const params = new URLSearchParams(search);
  return {
    kinds: params.getAll('type').filter((k): k is ChangeKind => (KINDS as string[]).includes(k)),
    product: params.get('product') ?? '',
    area: params.get('area') ?? '',
    year: params.get('year') ?? '',
    view: params.get('view') === 'releases' ? 'releases' : 'changes',
  };
}

/**
 * Loads the changes of every release of a feed. The plugin writes these
 * files (discourse-content-plugin.ts). Webpack puts each in its own chunk, so
 * the static HTML does not carry it. The import paths must be literal, so
 * each feed has its own line.
 */
const LOAD_CHANGES: Record<ReleaseFeedKey, () => Promise<{default: IndexedChange[]}>> = {
  // @ts-ignore -- The file exists only after the plugin runs.
  saas: () => import('@generated/discourse-content/default/release-notes-saas-changes.json'),
  // @ts-ignore -- The file exists only after the plugin runs.
  va: () => import('@generated/discourse-content/default/release-notes-va-changes.json'),
};

/** Loads the changes of every release. Until then, the page has the newest releases only. */
function useAllChanges(feed: ReleaseFeed, latest: IndexedChange[]): {changes: IndexedChange[]; complete: boolean} {
  const [all, setAll] = useState<IndexedChange[] | null>(null);
  useEffect(() => {
    let cancelled = false;
    LOAD_CHANGES[feed.key]()
      .then((module) => !cancelled && setAll(module.default))
      .catch(() => {
        // Keep the newest releases.
      });
    return () => {
      cancelled = true;
    };
  }, [feed.key]);
  return {changes: all ?? latest, complete: all !== null};
}

/**
 * Release notes from after the build. They have no page on the site yet, so
 * the notice links to the forum until the next build. On localhost the forum
 * blocks the request (CORS), and the page shows no notice.
 */
function useNewerReleases(feed: ReleaseFeed, releases: ReleaseSummary[]): {id: number; title: string; url: string}[] {
  const [newer, setNewer] = useState<{id: number; title: string; url: string}[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    const known = new Set(releases.map((r) => r.id));
    fetch(`${DISCOURSE_BASE}/c/${feed.categoryPath}/l/latest.json`, {
      headers: {Accept: 'application/json'},
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const topics: {id: number; slug: string; title: string; pinned: boolean}[] = data?.topic_list?.topics ?? [];
        const newest = Math.max(0, ...releases.map((r) => r.id));
        setNewer(
          topics
            // A topic that the build left out (it failed to load) is not new.
            .filter((t) => !t.pinned && !known.has(t.id) && t.id > newest)
            .map((t) => ({id: t.id, title: t.title, url: `${DISCOURSE_BASE}/t/${t.slug}/${t.id}`})),
        );
      })
      .catch(() => {
        // No forum. Keep the build content.
      });
    return () => controller.abort();
  }, [feed.categoryPath, releases]);
  return newer;
}

/** Counts each value. Returns the values, most used first. */
function countBy(values: string[]): [string, number][] {
  const counts = new Map<string, number>();
  for (const value of values) counts.set(value, (counts.get(value) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function Counts({release}: {release: ReleaseSummary}) {
  const kinds = KINDS.filter((kind) => release.counts[kind] > 0);
  if (kinds.length === 0) return <span className={styles.noChanges}>No changes</span>;
  return (
    <span className={styles.counts}>
      {kinds.map((kind) => (
        <KindBadge key={kind} kind={kind} count={release.counts[kind]} />
      ))}
    </span>
  );
}

/** One release and the changes to show for it. */
function ReleaseGroup({
  release,
  changes,
  loading,
  total,
}: {
  release: ReleaseSummary;
  changes: IndexedChange[];
  /** True when the changes of this release did not load yet. */
  loading: boolean;
  /** Set when a filter shows only some of the changes. */
  total?: number;
}) {
  const all = KINDS.reduce((sum, kind) => sum + release.counts[kind], 0);
  return (
    <section className={styles.release} aria-labelledby={`release-${release.id}`}>
      <header className={styles.releaseHead}>
        <h2 className={styles.releaseTitle} id={`release-${release.id}`}>
          <Link to={release.path}>{formatReleaseDate(release.date)}</Link>
        </h2>
        <Versions versions={release.versions} />
        <Counts release={release} />
        <Link to={release.path} className={styles.releaseLink}>
          {total !== undefined && total < all ? `${total} of ${all} changes` : 'Release note'}{' '}
          <i className="fa-solid fa-arrow-right" aria-hidden="true" />
        </Link>
      </header>
      {loading ? (
        <p className={styles.muted}>Loading the changes…</p>
      ) : changes.length === 0 ? (
        <p className={styles.muted}>No new features, enhancements or fixes in this release.</p>
      ) : (
        <div className={styles.changeList}>
          {changes.map((change) => (
            <ChangeItem key={change.anchor} change={change} href={`${release.path}#${change.anchor}`} />
          ))}
        </div>
      )}
    </section>
  );
}

/** Every release, by year, with its counts. */
function ReleaseArchive({releases}: {releases: ReleaseSummary[]}) {
  const years = useMemo(() => {
    const byYear = new Map<string, ReleaseSummary[]>();
    for (const release of releases) {
      const year = release.date.slice(0, 4);
      byYear.set(year, [...(byYear.get(year) ?? []), release]);
    }
    return [...byYear];
  }, [releases]);
  if (releases.length === 0) return <div className={landing.empty}><p>No releases match the filters.</p></div>;
  return (
    <div className={styles.archive}>
      {years.map(([year, list]) => (
        <section key={year} className={styles.archiveYear} aria-labelledby={`year-${year}`}>
          <h2 className={styles.archiveTitle} id={`year-${year}`}>
            {year} <span className={styles.muted}>{list.length} {list.length === 1 ? 'release' : 'releases'}</span>
          </h2>
          <ul className={styles.archiveList}>
            {list.map((release) => (
              <li key={release.id}>
                <Link to={release.path} className={styles.archiveRow}>
                  <span className={styles.archiveDate}>{formatReleaseDate(release.date, 'short')}</span>
                  <Versions versions={release.versions} />
                  <Counts release={release} />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

interface LandingProps {
  feed: ReleaseFeed;
  /** Newest first. */
  releases: ReleaseSummary[];
  /** The changes of the newest releases. */
  latest: IndexedChange[];
}

function ReleaseNotesLanding({feed, releases, latest}: LandingProps): JSX.Element {
  const {changes, complete} = useAllChanges(feed, latest);
  const newer = useNewerReleases(feed, releases);
  const releaseById = useMemo(() => new Map(releases.map((r) => [r.id, r])), [releases]);
  // The search also matches the versions of each release (VA notes).
  const releaseText = useMemo(() => new Map(releases.map((r) => [r.id, versionsText(r.versions)])), [releases]);
  const loadedReleases = useMemo(() => new Set(changes.map((c) => c.release)), [changes]);

  // The static HTML has no query string. Read it after the first render, so
  // the first client render matches the server HTML.
  const location = useLocation();
  const history = useHistory();
  const [search, setSearch] = useState('');
  useEffect(() => setSearch(location.search), [location.search]);
  const {kinds, product, area, year, view} = readFilters(search);

  // The input is the source of the search text. An effect copies it to the
  // URL after a short delay (as on the blog landing page).
  const [query, setQuery] = useState('');
  useEffect(() => {
    setQuery(new URLSearchParams(window.location.search).get('q') ?? '');
  }, []);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = new URLSearchParams(window.location.search);
      const value = query.trim();
      if ((next.get('q') ?? '') === value) return;
      if (value) next.set('q', value);
      else next.delete('q');
      const text = next.toString();
      history.replace({search: text ? `?${text}` : ''});
    }, 300);
    return () => window.clearTimeout(timer);
  }, [query, history]);

  const update = (change: (params: URLSearchParams) => void) => {
    const next = new URLSearchParams(window.location.search);
    change(next);
    const text = next.toString();
    history.replace({search: text ? `?${text}` : ''});
  };
  const setParam = (name: string, value: string) =>
    update((params) => {
      if (value) params.set(name, value);
      else params.delete(name);
      // A new product starts with all its areas.
      if (name === 'product') params.delete('area');
    });
  const toggleKind = (kind: ChangeKind) =>
    update((params) => {
      const next = kinds.includes(kind) ? kinds.filter((k) => k !== kind) : [...kinds, kind];
      params.delete('type');
      for (const k of KINDS) if (next.includes(k)) params.append('type', k);
    });
  const clearFilters = () => {
    setQuery('');
    update((params) => {
      for (const name of ['q', 'type', 'product', 'area', 'year']) params.delete(name);
    });
  };

  // "/" puts the cursor in the search field, as on many documentation sites.
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      e.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const words = searchWords(query);
  const filtering = Boolean(words.length || kinds.length || product || year);

  const inYear = (change: IndexedChange) => !year || releaseById.get(change.release)?.date.startsWith(year);
  const inProduct = (change: IndexedChange) =>
    !product || change.products.some((p) => p.family === product && (!area || p.area === area));
  const ofKind = (change: IndexedChange) => kinds.length === 0 || kinds.includes(change.kind);

  // Each filter counts the changes that the other filters leave.
  const {results, kindCounts, families, allFamilies, areas} = useMemo(() => {
    const searched = changes.filter((c) => inYear(c) && matchesWords(c, words, releaseText.get(c.release)));
    const forKinds = searched.filter(inProduct);
    const forProducts = searched.filter(ofKind);
    const counted = countBy(forProducts.flatMap((c) => [...new Set(c.products.map((p) => p.family))]));
    return {
      results: forKinds.filter(ofKind),
      kindCounts: countBy(forKinds.map((c) => c.kind)),
      // The dropdown lists only the products of the feed (feed.products).
      families: feed.products ? counted.filter(([family]) => feed.products!.includes(family)) : counted,
      allFamilies: counted,
      areas: product
        ? countBy(forProducts.flatMap((c) => c.products.filter((p) => p.family === product && p.area).map((p) => p.area)))
        : [],
    };
    // The filter functions read these values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [changes, words.join(' '), kinds.join(','), product, area, year, releaseById, releaseText, feed.products]);
  const kindCount = (kind: ChangeKind) => kindCounts.find(([k]) => k === kind)?.[1] ?? 0;
  const years = useMemo(() => [...new Set(releases.map((r) => r.date.slice(0, 4)))], [releases]);

  // Group the results by release, newest release first.
  const byRelease = useMemo(() => {
    const groups = new Map<number, IndexedChange[]>();
    for (const change of results) groups.set(change.release, [...(groups.get(change.release) ?? []), change]);
    return groups;
  }, [results]);

  const [shownReleases, setShownReleases] = useState(RELEASE_PAGE);
  const [shownChanges, setShownChanges] = useState(CHANGE_PAGE);
  useEffect(() => setShownChanges(CHANGE_PAGE), [query, search]);

  // Without a filter: whole releases, a page at a time. With a filter: the
  // matching changes, a page at a time, under their release.
  let groups: {release: ReleaseSummary; changes: IndexedChange[]; total?: number}[] = [];
  let more = 0;
  if (!filtering) {
    groups = releases.slice(0, shownReleases).map((release) => ({release, changes: byRelease.get(release.id) ?? []}));
    more = Math.max(0, releases.length - shownReleases);
  } else {
    let left = shownChanges;
    for (const release of releases) {
      const list = byRelease.get(release.id);
      if (!list) continue;
      if (left <= 0) break;
      groups.push({release, changes: list.slice(0, left), total: list.length});
      left -= list.length;
    }
    more = Math.max(0, results.length - shownChanges);
  }
  const archive = releases.filter((r) => !year || r.date.startsWith(year));

  const resultsRef = useRef<HTMLDivElement>(null);
  useSearchHighlight(resultsRef, words, `${view}|${results.length}|${shownChanges}|${shownReleases}|${complete}`);

  const latestRelease = releases[0];
  const productLabel = product ? (area ? `${product} - ${area}` : product) : '';

  return (
    <CommunityTheme className={clsx(shared.root, landing.page, styles.page)}>
      <section className={landing.hero}>
        <div className={clsx(shared.container, landing.heroGrid)}>
          <div className={landing.heroText}>
            <p className={landing.eyebrow}>{feed.title}</p>
            <h1 className={landing.heroTitle}>{feed.heading}</h1>
            <p className={landing.heroLead}>{feed.lead}</p>
            <div className={landing.heroActions}>
              <SubscribeButton appearance="inverse" />
            </div>
          </div>
          {latestRelease && (
            <Link to={latestRelease.path} className={clsx(landing.featured, styles.latest)}>
              <div className={landing.featuredBody}>
                <p className={styles.latestLabel}>Latest release</p>
                <h2 className={landing.featuredTitle}>{formatReleaseDate(latestRelease.date)}</h2>
                <Versions versions={latestRelease.versions} className={styles.latestVersions} />
                <Counts release={latestRelease} />
                <span className={styles.latestLink}>
                  Read the release note <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
              </div>
            </Link>
          )}
        </div>
      </section>

      <div className={shared.container}>
        {newer.length > 0 && (
          <div className={styles.notice} role="status">
            <i className="fa-solid fa-bell" aria-hidden="true" />
            <span>
              New on the forum:{' '}
              {newer.map((note, i) => (
                <React.Fragment key={note.id}>
                  {i > 0 && ', '}
                  <a href={note.url}>{note.title}</a>
                </React.Fragment>
              ))}
            </span>
          </div>
        )}

        {/* Sticks under the navbar, so the filters stay next to the results. */}
        <div className={styles.toolbar}>
          <div className={styles.searchRow}>
            <label className={clsx(landing.search, styles.search)}>
              <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
              <span className={styles.srOnly}>Search release notes</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={feed.searchPlaceholder}
                autoComplete="off"
                spellCheck={false}
              />
              {query ? (
                <button type="button" className={landing.searchClear} onClick={() => setQuery('')} aria-label="Clear the search">
                  <i className="fa-solid fa-xmark" aria-hidden="true" />
                </button>
              ) : (
                <kbd className={styles.kbd} aria-hidden="true">
                  /
                </kbd>
              )}
            </label>
            <div className={styles.viewToggle} role="radiogroup" aria-label="View">
              {(['changes', 'releases'] as View[]).map((v) => (
                <button
                  key={v}
                  type="button"
                  role="radio"
                  aria-checked={view === v}
                  className={clsx(styles.viewOption, view === v && styles.viewActive)}
                  onClick={() => setParam('view', v === 'changes' ? '' : v)}>
                  <i className={v === 'changes' ? 'fa-solid fa-list' : 'fa-regular fa-calendar'} aria-hidden="true" />{' '}
                  {v === 'changes' ? 'Changes' : 'All releases'}
                </button>
              ))}
            </div>
          </div>

          {view === 'changes' && (
            <div className={styles.filterRow}>
              <div className={styles.kindFilters} role="group" aria-label="Kind of change">
                {KINDS.filter((k) => k !== 'other' || kindCount(k) > 0).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    aria-pressed={kinds.includes(kind)}
                    className={clsx(styles.kindFilter, kinds.includes(kind) && styles.kindFilterActive)}
                    onClick={() => toggleKind(kind)}>
                    {KIND_LABELS[kind].many}
                    {complete && <span className={styles.filterCount}>{kindCount(kind)}</span>}
                  </button>
                ))}
              </div>
              <label className={styles.select}>
                <span>Product</span>
                <select value={product} onChange={(e) => setParam('product', e.target.value)}>
                  <option value="">All products</option>
                  {/* Keep the chosen product in the list when the list leaves it out:
                      no change of it matches, or a product link chose a product
                      that is not in feed.products. */}
                  {product && !families.some(([f]) => f === product) && (
                    <option value={product}>
                      {product} ({allFamilies.find(([f]) => f === product)?.[1] ?? 0})
                    </option>
                  )}
                  {families.map(([family, count]) => (
                    <option key={family} value={family}>
                      {family} ({count})
                    </option>
                  ))}
                </select>
              </label>
              {product && (areas.length > 0 || area) && (
                <label className={styles.select}>
                  <span>Area</span>
                  <select value={area} onChange={(e) => setParam('area', e.target.value)}>
                    <option value="">All areas</option>
                    {area && !areas.some(([a]) => a === area) && <option value={area}>{area} (0)</option>}
                    {areas.map(([name, count]) => (
                      <option key={name} value={name}>
                        {name} ({count})
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label className={styles.select}>
                <span>Year</span>
                <select value={year} onChange={(e) => setParam('year', e.target.value)}>
                  <option value="">All years</option>
                  {years.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          )}
        </div>

        <div ref={resultsRef}>
          {view === 'releases' ? (
            <ReleaseArchive releases={archive} />
          ) : (
            <>
              {filtering && (
                <div className={landing.resultBar}>
                  <p className={landing.resultText} aria-live="polite">
                    {complete ? (
                      <>
                        <strong>{results.length}</strong> {results.length === 1 ? 'change' : 'changes'} in{' '}
                        <strong>{byRelease.size}</strong> {byRelease.size === 1 ? 'release' : 'releases'}
                      </>
                    ) : (
                      'Loading every release…'
                    )}
                    {words.length > 0 && (
                      <>
                        {' '}
                        matching <strong>“{query.trim()}”</strong>
                      </>
                    )}
                    {kinds.length > 0 && (
                      <>
                        {' '}
                        in <strong>{kinds.map((k) => KIND_LABELS[k].many.toLowerCase()).join(' and ')}</strong>
                      </>
                    )}
                    {productLabel && (
                      <>
                        {' '}
                        for <strong>{productLabel}</strong>
                      </>
                    )}
                    {year && (
                      <>
                        {' '}
                        in <strong>{year}</strong>
                      </>
                    )}
                    <button type="button" className={landing.clearLink} onClick={clearFilters}>
                      Clear
                    </button>
                  </p>
                </div>
              )}

              {groups.length > 0 ? (
                groups.map(({release, changes: list, total}) => (
                  <ReleaseGroup
                    key={release.id}
                    release={release}
                    changes={list}
                    total={total}
                    loading={
                      !filtering &&
                      !complete &&
                      !loadedReleases.has(release.id) &&
                      KINDS.some((kind) => release.counts[kind] > 0)
                    }
                  />
                ))
              ) : complete || !filtering ? (
                <div className={landing.empty}>
                  <p>No changes match the filters.</p>
                  <button type="button" className={landing.filter} onClick={clearFilters}>
                    Clear filters
                  </button>
                </div>
              ) : null}

              {more > 0 && (
                <div className={landing.more}>
                  <button
                    type="button"
                    className={landing.moreButton}
                    onClick={() =>
                      filtering ? setShownChanges(shownChanges + CHANGE_PAGE) : setShownReleases(shownReleases + RELEASE_PAGE)
                    }>
                    {filtering ? 'Show more changes' : 'Show older releases'}
                  </button>
                  <span>
                    {filtering
                      ? `Showing ${shownChanges} of ${results.length} changes`
                      : `Showing ${shownReleases} of ${releases.length} releases`}
                  </span>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </CommunityTheme>
  );
}

/** Readers must log in to see the notes (see LoginGate). */
export default function ReleaseNotesLandingPage(props: LandingProps): JSX.Element {
  return (
    <Layout title={props.feed.title} description={props.feed.description}>
      <ReleaseFeedContext.Provider value={props.feed}>
        <LoginGate>
          <ReleaseNotesLanding {...props} />
        </LoginGate>
      </ReleaseFeedContext.Provider>
    </Layout>
  );
}
