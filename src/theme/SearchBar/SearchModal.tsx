import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import clsx from 'clsx';
import {useHistory} from '@docusaurus/router';
import {
  PAGE_SIZE,
  SDK_LANGUAGES,
  SECTIONS,
  highlight,
  search,
  sitePath,
  type Hit,
  type Query,
  type Result,
  type SearchConfig,
  type SectionId,
} from './algolia';
import styles from './styles.module.css';

type Filter = 'all' | SectionId;

interface Props {
  config: SearchConfig;
  placeholder: string;
  initialQuery: string;
  onClose: () => void;
}

interface Recent {
  title: string;
  url: string;
  section?: SectionId;
}

const RECENT_KEY = 'sp-search-recent';
const RECENT_MAX = 6;
const DEBOUNCE_MS = 150;

function readRecent(): Recent[] {
  try {
    const value = JSON.parse(window.localStorage.getItem(RECENT_KEY) ?? '[]');
    return Array.isArray(value) ? value.slice(0, RECENT_MAX) : [];
  } catch {
    return [];
  }
}

function saveRecent(entry: Recent): Recent[] {
  const next = [entry, ...readRecent().filter((r) => r.url !== entry.url)].slice(0, RECENT_MAX);
  try {
    window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Storage is not available, for example in a private window.
  }
  return next;
}

function formatDate(value?: string): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString('en-US', {month: 'short', day: 'numeric', year: 'numeric'});
}

const languageLabel = (id?: string) => SDK_LANGUAGES.find((l) => l.id === id)?.label ?? id;

/** The page title, and the headings that lead to the matched part of the page. */
function titleParts(hit: Hit): {title: string; trail: string[]} {
  const h = hit._highlightResult?.hierarchy ?? {};
  const value = (lvl: string) => (h[lvl]?.value ?? hit.hierarchy[lvl] ?? null) as string | null;
  const title = value('lvl1') ?? hit.hierarchy.lvl0 ?? hit.url;
  const trail: string[] = [];
  for (const lvl of ['lvl2', 'lvl3', 'lvl4', 'lvl5', 'lvl6']) {
    const part = value(lvl);
    if (part) trail.push(part);
  }
  return {title, trail};
}

function plainTitle(hit: Hit): string {
  return hit.hierarchy.lvl1 ?? hit.hierarchy.lvl0 ?? hit.url;
}

/** What one search request is for. The key also names it in the cache. */
interface Plan {
  key: string;
  queries: Query[];
}

function plan(query: string, filter: Filter, sdkLanguage: string, page: number): Plan {
  if (filter === 'all') {
    return {
      key: `all|${query}`,
      queries: SECTIONS.map((s) => ({query, section: s.id, hitsPerPage: s.preview})),
    };
  }
  return {
    key: `${filter}|${sdkLanguage}|${page}|${query}`,
    queries: [
      {
        query,
        section: filter,
        sdkLanguage: filter === 'sdk' ? sdkLanguage : undefined,
        hitsPerPage: PAGE_SIZE,
        page,
        facets: filter === 'sdk' ? ['sdk_language'] : undefined,
      },
    ],
  };
}

function HitRow({
  hit,
  id,
  active,
  showSection,
  onHover,
  onOpen,
}: {
  hit: Hit;
  id: string;
  active: boolean;
  showSection: boolean;
  onHover: () => void;
  onOpen: (hit: Hit, event: React.MouseEvent) => void;
}) {
  const {title, trail} = titleParts(hit);
  const snippet = hit._snippetResult?.content?.value;
  const type = hit.content_type;
  const media = type === 'blog' || type === 'video';
  const date = formatDate(hit.date);

  return (
    <li role="presentation">
      <a
        id={id}
        role="option"
        aria-selected={active}
        href={sitePath(hit.url)}
        className={clsx(styles.hit, active && styles.hitActive, media && styles.hitMedia)}
        onMouseMove={onHover}
        onClick={(event) => onOpen(hit, event)}>
        {media && (
          <span className={clsx(styles.thumb, type === 'video' && styles.thumbVideo)}>
            {hit.image ? (
              <img src={hit.image} alt="" loading="lazy" />
            ) : (
              <i className={type === 'video' ? 'fa-solid fa-circle-play' : 'fa-solid fa-newspaper'} aria-hidden="true" />
            )}
          </span>
        )}
        <span className={styles.hitBody}>
          <span className={styles.hitTitleRow}>
            {hit.api_method && (
              <span className={clsx(styles.method, styles[`method${hit.api_method.toUpperCase()}`])}>
                {hit.api_method === 'Webhook' ? 'EVENT' : hit.api_method}
              </span>
            )}
            <span className={styles.hitTitle} dangerouslySetInnerHTML={{__html: highlight(title)}} />
            {type === 'sdk' && hit.sdk_language && (
              <span className={styles.badge}>{languageLabel(hit.sdk_language)}</span>
            )}
          </span>
          {hit.api_path && (
            <code
              className={styles.apiPath}
              dangerouslySetInnerHTML={{
                __html: highlight(hit._highlightResult?.api_path?.value ?? hit.api_path),
              }}
            />
          )}
          {trail.length > 0 && (
            <span className={styles.trail} dangerouslySetInnerHTML={{__html: trail.map(highlight).join(' › ')}} />
          )}
          {snippet && <span className={styles.snippet} dangerouslySetInnerHTML={{__html: highlight(snippet)}} />}
          {(media || showSection) && (
            <span className={styles.meta}>
              {showSection && hit.hierarchy.lvl0 && <span>{hit.hierarchy.lvl0}</span>}
              {media && hit.author && <span>{hit.author}</span>}
              {media && date && <span>{date}</span>}
            </span>
          )}
        </span>
        <i className={clsx('fa-solid fa-arrow-turn-down', styles.enterIcon)} aria-hidden="true" />
      </a>
    </li>
  );
}

export default function SearchModal({config, placeholder, initialQuery, onClose}: Props) {
  const history = useHistory();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const cache = useRef(new Map<string, Result[]>());

  const [query, setQuery] = useState(initialQuery);
  const [filter, setFilter] = useState<Filter>('all');
  const [sdkLanguage, setSdkLanguage] = useState('');
  const [page, setPage] = useState(0);
  const [results, setResults] = useState<{key: string; filter: Filter; data: Result[]} | null>(null);
  // Hits from earlier pages of the filtered view, for "Show more results".
  const [earlier, setEarlier] = useState<Hit[]>([]);
  const [fallback, setFallback] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<Recent[]>([]);

  const trimmed = query.trim();

  useEffect(() => {
    setRecent(readRecent());
    inputRef.current?.focus();
    inputRef.current?.select();
    const {overflow} = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  // A new query, filter or language starts again from the first page.
  useEffect(() => {
    setPage(0);
    setEarlier([]);
    setActive(0);
  }, [trimmed, filter, sdkLanguage]);

  useEffect(() => {
    if (!trimmed) {
      setResults(null);
      setFallback(null);
      setLoading(false);
      setError(null);
      return undefined;
    }
    const {key, queries} = plan(trimmed, filter, sdkLanguage, page);
    const cached = cache.current.get(key);
    if (cached) {
      setResults({key, filter, data: cached});
      setLoading(false);
      return undefined;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await search(config, queries, controller.signal);
        cache.current.set(key, data);
        setResults({key, filter, data});
        // Records from before the index had content_type match no section.
        // Search without a filter, so that the bar still finds something.
        if (filter === 'all' && data.every((r) => r.nbHits === 0)) {
          const [unfiltered] = await search(config, [{query: trimmed, hitsPerPage: PAGE_SIZE}], controller.signal);
          setFallback(unfiltered.nbHits > 0 ? unfiltered : null);
        } else {
          setFallback(null);
        }
      } catch (e) {
        if ((e as Error).name !== 'AbortError') setError((e as Error).message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, DEBOUNCE_MS);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [config, trimmed, filter, sdkLanguage, page]);

  // While the next results load, keep the previous results of the same view
  // on screen, so that the list does not flash empty at each keystroke. When
  // "Show more results" loads a page, `earlier` already shows the old hits.
  const fresh = results?.key === plan(trimmed, filter, sdkLanguage, page).key;
  const current =
    results && trimmed && (fresh || (results.filter === filter && page === 0)) ? results.data : null;
  const settled = fresh && !loading;

  // The groups of hits on screen, in order. Keyboard selection moves through them.
  const groups = useMemo(() => {
    if (!current) {
      const section = SECTIONS.find((s) => s.id === filter) ?? null;
      return earlier.length ? [{section, hits: earlier, total: earlier.length}] : [];
    }
    if (filter === 'all') {
      const sectioned = SECTIONS.map((section, i) => ({
        section,
        hits: current[i]?.hits ?? [],
        total: current[i]?.nbHits ?? 0,
      })).filter((g) => g.hits.length > 0);
      if (sectioned.length === 0 && fallback) {
        return [{section: null, hits: fallback.hits, total: fallback.nbHits}];
      }
      return sectioned;
    }
    const section = SECTIONS.find((s) => s.id === filter) ?? null;
    const hits = [...earlier, ...(current[0]?.hits ?? [])];
    return hits.length ? [{section, hits, total: current[0]?.nbHits ?? 0}] : [];
  }, [current, filter, earlier, fallback]);

  const flat = useMemo(() => groups.flatMap((g) => g.hits), [groups]);

  // The numbers on the filter chips come from the "All" view.
  const counts = useMemo(() => {
    const data = cache.current.get(plan(trimmed, 'all', '', 0).key);
    if (!data) return null;
    return Object.fromEntries(SECTIONS.map((s, i) => [s.id, data[i]?.nbHits ?? 0])) as Record<SectionId, number>;
  }, [trimmed, results]);

  const filtered = filter !== 'all' && current ? current[0] : null;
  const hasMore = filtered ? filtered.page + 1 < filtered.nbPages : false;
  const languageCounts = filter === 'sdk' && filtered?.facets?.sdk_language;

  const open = useCallback(
    (hit: Hit, event?: React.MouseEvent | React.KeyboardEvent) => {
      setRecent(saveRecent({title: plainTitle(hit), url: sitePath(hit.url), section: hit.content_type}));
      const path = sitePath(hit.url);
      const newTab = event && (event.metaKey || event.ctrlKey || event.shiftKey);
      if (newTab) {
        if (event.type === 'keydown') window.open(path, '_blank', 'noopener');
        return;
      }
      event?.preventDefault();
      onClose();
      if (path.startsWith('/')) history.push(path);
      else window.location.href = path;
    },
    [history, onClose],
  );

  const openRecent = (entry: Recent, event: React.MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onClose();
    history.push(entry.url);
  };

  const removeRecent = (url: string) => {
    const next = readRecent().filter((r) => r.url !== url);
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Storage is not available.
    }
    setRecent(next);
  };

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`#sp-search-hit-${active}`);
    el?.scrollIntoView({block: 'nearest'});
  }, [active]);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    // Arrows and Enter move through the results only from the search field.
    // On a chip or a link, they keep their usual behavior.
    if (event.target !== inputRef.current) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((i) => (flat.length ? (i + 1) % flat.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((i) => (flat.length ? (i - 1 + flat.length) % flat.length : 0));
    } else if (event.key === 'Enter' && flat[active]) {
      event.preventDefault();
      open(flat[active], event);
    }
  };

  const chooseFilter = (next: Filter) => {
    setFilter(next);
    if (next !== 'sdk') setSdkLanguage('');
    inputRef.current?.focus();
  };

  let index = 0;

  return createPortal(
    <div className={styles.backdrop} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Search" onKeyDown={onKeyDown}>
        <div className={styles.searchRow}>
          <i className={clsx('fa-solid fa-magnifying-glass', styles.searchIcon)} aria-hidden="true" />
          <input
            ref={inputRef}
            className={styles.input}
            type="search"
            value={query}
            placeholder={placeholder}
            onChange={(e) => setQuery(e.target.value)}
            role="combobox"
            aria-expanded={flat.length > 0}
            aria-controls="sp-search-results"
            aria-activedescendant={flat.length ? `sp-search-hit-${active}` : undefined}
            aria-autocomplete="list"
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          {loading && <span className={styles.spinner} aria-label="Searching" />}
          <button type="button" className={styles.close} onClick={onClose}>
            <span className={styles.closeWide}>Esc</span>
            <i className={clsx('fa-solid fa-xmark', styles.closeNarrow)} aria-hidden="true" />
            <span className={styles.srOnly}>Close search</span>
          </button>
        </div>

        <div className={styles.filters} role="toolbar" aria-label="Search in">
          {[{id: 'all' as Filter, label: 'All', icon: 'fa-solid fa-layer-group'}, ...SECTIONS].map((s) => (
            <button
              key={s.id}
              type="button"
              className={clsx(styles.chip, filter === s.id && styles.chipActive)}
              aria-pressed={filter === s.id}
              onClick={() => chooseFilter(s.id)}>
              <i className={s.icon} aria-hidden="true" />
              {s.label}
              {counts && s.id !== 'all' && <span className={styles.chipCount}>{counts[s.id as SectionId]}</span>}
            </button>
          ))}
        </div>

        {filter === 'sdk' && (
          <div className={clsx(styles.filters, styles.subFilters)} role="toolbar" aria-label="SDK language">
            {[{id: '', label: 'All languages'}, ...SDK_LANGUAGES].map((l) => (
              <button
                key={l.id || 'any'}
                type="button"
                className={clsx(styles.chip, styles.chipSmall, sdkLanguage === l.id && styles.chipActive)}
                aria-pressed={sdkLanguage === l.id}
                onClick={() => setSdkLanguage(l.id)}>
                {l.label}
                {languageCounts && l.id && !sdkLanguage && (
                  <span className={styles.chipCount}>{languageCounts[l.id] ?? 0}</span>
                )}
              </button>
            ))}
          </div>
        )}

        <div className={styles.results} id="sp-search-results" role="listbox" ref={listRef}>
          {!trimmed && recent.length > 0 && (
            <section className={styles.group}>
              <h3 className={styles.groupTitle}>
                <i className="fa-solid fa-clock-rotate-left" aria-hidden="true" /> Recent
              </h3>
              <ul className={styles.hits}>
                {recent.map((r) => (
                  <li key={r.url} className={styles.recentRow}>
                    <a className={clsx(styles.hit, styles.recent)} href={r.url} onClick={(e) => openRecent(r, e)}>
                      <span className={styles.hitTitle}>{r.title}</span>
                      {r.section && (
                        <span className={styles.badge}>{SECTIONS.find((s) => s.id === r.section)?.label}</span>
                      )}
                    </a>
                    <button
                      type="button"
                      className={styles.removeRecent}
                      onClick={() => removeRecent(r.url)}
                      title="Remove from recent">
                      <i className="fa-solid fa-xmark" aria-hidden="true" />
                      <span className={styles.srOnly}>Remove {r.title} from recent</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!trimmed && recent.length === 0 && (
            <p className={styles.message}>Search APIs, guides, the CLI, SDKs, blog posts and videos.</p>
          )}

          {error && <p className={styles.message}>Search is not available now. {error}</p>}

          {trimmed && settled && groups.length === 0 && !error && (
            <p className={styles.message}>
              No results for <strong>“{trimmed}”</strong>
              {filter !== 'all' && (
                <>
                  {' '}in {SECTIONS.find((s) => s.id === filter)?.label}.{' '}
                  <button type="button" className={styles.linkButton} onClick={() => chooseFilter('all')}>
                    Search everything
                  </button>
                </>
              )}
            </p>
          )}

          {groups.map((group) => (
            <section key={group.section?.id ?? 'results'} className={styles.group}>
              <h3 className={styles.groupTitle}>
                {group.section && <i className={group.section.icon} aria-hidden="true" />}
                {group.section?.label ?? 'Results'}
                {filter === 'all' && group.section && group.total > group.hits.length && (
                  <button
                    type="button"
                    className={styles.seeAll}
                    onClick={() => chooseFilter(group.section!.id)}>
                    See all {group.total.toLocaleString()}
                  </button>
                )}
              </h3>
              <ul className={clsx(styles.hits, group.section && (group.section.id === 'blog' || group.section.id === 'video') && filter === 'all' && styles.mediaGrid)}>
                {group.hits.map((hit) => {
                  const i = index++;
                  return (
                    <HitRow
                      key={`${hit.objectID}-${i}`}
                      hit={hit}
                      id={`sp-search-hit-${i}`}
                      active={i === active}
                      showSection={filter !== 'all' || !group.section}
                      onHover={() => setActive(i)}
                      onOpen={open}
                    />
                  );
                })}
              </ul>
            </section>
          ))}

          {hasMore && (
            <button
              type="button"
              className={styles.more}
              disabled={loading}
              onClick={() => {
                setEarlier(groups[0]?.hits ?? []);
                setPage((p) => p + 1);
              }}>
              Show more results
            </button>
          )}
        </div>

        <footer className={styles.footer}>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> to move
          </span>
          <span>
            <kbd>↵</kbd> to open
          </span>
          <span>
            <kbd>esc</kbd> to close
          </span>
          <span className={styles.powered}>
            Search by{' '}
            <a href="https://www.algolia.com/" target="_blank" rel="noopener noreferrer">
              Algolia
            </a>
          </span>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
