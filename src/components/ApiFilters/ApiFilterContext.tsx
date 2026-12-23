import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {useLocation} from '@docusaurus/router';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {useForumGroups} from '@site/src/components/community/forum';

/**
 * Filter metadata that `createDocItem` in plugins.ts adds to each ISC API
 * sidebar item as `customProps.apiFilter`.
 */
export type ApiFilterProps = {
  labels: string[];
  /**
   * Discourse groups that can see the endpoint, from `user-group` in
   * `x-sailpoint-labels`. Missing or empty means everybody.
   */
  groups?: string[];
  deprecated: boolean;
  experimental: boolean;
};

/**
 * The names of the Discourse groups of the reader. `undefined` while the site
 * asks the forum (and during server rendering), an empty list when logged out.
 */
export type ReaderGroups = string[] | undefined;

/**
 * True if a reader in `readerGroups` can see something that is restricted to
 * `groups`. Not restricted means everybody. While the reader is unknown, a
 * restricted item is hidden, so it does not show and then go away.
 * Discourse group names do not depend on case.
 */
export function canAccessGroups(
  groups: string[] | undefined,
  readerGroups: ReaderGroups,
): boolean {
  if (!groups || groups.length === 0) {
    return true;
  }
  if (!readerGroups) {
    return false;
  }
  const mine = new Set(readerGroups.map((group) => group.toLowerCase()));
  return groups.some((group) => mine.has(group.toLowerCase()));
}

export type ApiStatus = 'stable' | 'experimental' | 'deprecated';

export type ApiFilterState = {
  /** Labels the user selected. Empty means "do not filter by label". */
  labels: string[];
  /** Statuses to show. */
  statuses: Record<ApiStatus, boolean>;
  /** Whether the panel is collapsed. */
  collapsed: boolean;
};

const STORAGE_KEY = 'isc-api-filters';

export const DEFAULT_API_FILTER_STATE: ApiFilterState = {
  labels: [],
  statuses: {stable: true, experimental: true, deprecated: true},
  collapsed: true,
};

const ALL_STATUSES: ApiStatus[] = ['stable', 'experimental', 'deprecated'];

/** Query parameter names for a filter in the URL. */
const LABELS_PARAM = 'labels';
const STATUS_PARAM = 'status';
/** `status=none` means that every status is hidden. */
const STATUS_NONE = 'none';

type ApiFilterContextValue = {
  state: ApiFilterState;
  /** The Discourse groups of the reader. Restricted endpoints use them. */
  readerGroups: ReaderGroups;
  isActive: boolean;
  activeCount: number;
  toggleLabel: (label: string) => void;
  toggleStatus: (status: ApiStatus) => void;
  setCollapsed: (collapsed: boolean) => void;
  reset: () => void;
  /** Replaces the selected labels with the spelling from the spec and drops unknown labels. */
  normalizeLabels: (knownLabels: string[]) => void;
};

const ApiFilterContext = createContext<ApiFilterContextValue | null>(null);

function readStoredState(): ApiFilterState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_API_FILTER_STATE;
    }
    const parsed = JSON.parse(raw);
    return {
      labels: Array.isArray(parsed?.labels)
        ? parsed.labels.filter((label: unknown) => typeof label === 'string')
        : [],
      statuses: {
        ...DEFAULT_API_FILTER_STATE.statuses,
        ...(parsed?.statuses ?? {}),
      },
      collapsed:
        typeof parsed?.collapsed === 'boolean'
          ? parsed.collapsed
          : DEFAULT_API_FILTER_STATE.collapsed,
    };
  } catch {
    return DEFAULT_API_FILTER_STATE;
  }
}

/**
 * Reads a filter from the `labels` and `status` query parameters.
 * Returns undefined if the URL has no valid filter parameter.
 *
 * Examples: `?labels=SAF`, `?status=experimental`,
 * `?labels=SAF&status=stable,experimental`.
 */
export function parseFilterFromSearch(
  search: string,
): Pick<ApiFilterState, 'labels' | 'statuses'> | undefined {
  const params = new URLSearchParams(search);
  const splitParam = (name: string) =>
    params
      .getAll(name)
      .flatMap((value) => value.split(','))
      .map((value) => value.trim())
      .filter((value) => value !== '');

  const labels = [...new Set(splitParam(LABELS_PARAM))];

  const rawStatuses = splitParam(STATUS_PARAM).map((s) => s.toLowerCase());
  const validStatuses = rawStatuses.filter((s): s is ApiStatus =>
    (ALL_STATUSES as string[]).includes(s),
  );
  const statusNone = rawStatuses.includes(STATUS_NONE);
  const hasStatus = validStatuses.length > 0 || statusNone;

  if (labels.length === 0 && !hasStatus) {
    return undefined;
  }
  return {
    labels,
    statuses: hasStatus
      ? {
          stable: validStatuses.includes('stable'),
          experimental: validStatuses.includes('experimental'),
          deprecated: validStatuses.includes('deprecated'),
        }
      : {...DEFAULT_API_FILTER_STATE.statuses},
  };
}

/**
 * Returns `search` with the filter parameters set from `state`.
 * Other query parameters stay as they are.
 */
export function buildSearchWithFilter(
  state: ApiFilterState,
  search: string,
): string {
  const params = new URLSearchParams(search);
  params.delete(LABELS_PARAM);
  params.delete(STATUS_PARAM);
  if (state.labels.length > 0) {
    params.set(LABELS_PARAM, state.labels.join(','));
  }
  const shown = ALL_STATUSES.filter((status) => state.statuses[status]);
  if (shown.length < ALL_STATUSES.length) {
    params.set(STATUS_PARAM, shown.length > 0 ? shown.join(',') : STATUS_NONE);
  }
  // Keep commas readable in the address bar.
  const query = params.toString().replace(/%2C/gi, ',');
  return query ? `?${query}` : '';
}

/**
 * True for pages that use the ISC API sidebar. NERM, IIQ and ARM API docs
 * live under /docs/api too, but they have no filter.
 */
export function isIscApiPath(pathname: string): boolean {
  return (
    /^\/docs\/api(\/|$)/.test(pathname) &&
    !/^\/docs\/api\/(nerm|iiq|arm)(\/|$)/.test(pathname)
  );
}

/** Full URL of the current page with the filter from `state`. */
export function buildFilterUrl(state: ApiFilterState): string {
  const {origin, pathname, search, hash} = window.location;
  return `${origin}${pathname}${buildSearchWithFilter(state, search)}${hash}`;
}

export function ApiFilterProvider({children}: {children: ReactNode}) {
  const location = useLocation();
  const readerGroups = useForumGroups();
  // The first render uses the default state on the server and in the browser.
  // The stored state loads after hydration, so the HTML from SSR stays valid.
  const [state, setState] = useState<ApiFilterState>(DEFAULT_API_FILTER_STATE);
  const [loaded, setLoaded] = useState(false);

  // Load the saved filter once. A filter in the URL wins over the saved one,
  // and the panel opens so that the reader sees why the list is short.
  useEffect(() => {
    const fromUrl = parseFilterFromSearch(window.location.search);
    setState(
      fromUrl ? {...fromUrl, collapsed: false} : readStoredState(),
    );
    setLoaded(true);
  }, []);

  // Apply a filter link that the reader opens inside the site.
  useEffect(() => {
    if (!loaded) {
      return;
    }
    const fromUrl = parseFilterFromSearch(location.search);
    if (fromUrl) {
      setState((prev) =>
        sameFilter(prev, fromUrl) ? prev : {...fromUrl, collapsed: false},
      );
    }
    // Only a new URL applies a filter. State changes must not re-apply it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, location.pathname]);

  useEffect(() => {
    if (!loaded) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be full or blocked. The filter then works for this visit only.
    }
  }, [state, loaded]);

  // Keep the address bar in step with the filter on ISC API pages, so that
  // the URL can be shared as it is. replaceState does not add a history entry
  // and does not make the router reload or scroll the page.
  useEffect(() => {
    if (!loaded || !isIscApiPath(window.location.pathname)) {
      return;
    }
    const {pathname, search, hash} = window.location;
    const nextSearch = buildSearchWithFilter(state, search);
    if (nextSearch !== search) {
      window.history.replaceState(
        window.history.state,
        '',
        `${pathname}${nextSearch}${hash}`,
      );
    }
  }, [state, loaded, location.pathname]);

  const toggleLabel = useCallback((label: string) => {
    setState((prev) => ({
      ...prev,
      labels: prev.labels.includes(label)
        ? prev.labels.filter((l) => l !== label)
        : [...prev.labels, label],
    }));
  }, []);

  const toggleStatus = useCallback((status: ApiStatus) => {
    setState((prev) => ({
      ...prev,
      statuses: {...prev.statuses, [status]: !prev.statuses[status]},
    }));
  }, []);

  const setCollapsed = useCallback((collapsed: boolean) => {
    setState((prev) => ({...prev, collapsed}));
  }, []);

  const reset = useCallback(() => {
    setState((prev) => ({
      ...DEFAULT_API_FILTER_STATE,
      collapsed: prev.collapsed,
    }));
  }, []);

  const normalizeLabels = useCallback((knownLabels: string[]) => {
    setState((prev) => {
      const byLowerCase = new Map(
        knownLabels.map((label) => [label.toLowerCase(), label]),
      );
      const labels = [
        ...new Set(
          prev.labels
            .map((label) => byLowerCase.get(label.toLowerCase()))
            .filter((label): label is string => !!label),
        ),
      ];
      const unchanged =
        labels.length === prev.labels.length &&
        labels.every((label, i) => label === prev.labels[i]);
      return unchanged ? prev : {...prev, labels};
    });
  }, []);

  const value = useMemo<ApiFilterContextValue>(() => {
    const hiddenStatuses = Object.values(state.statuses).filter((v) => !v)
      .length;
    const activeCount = state.labels.length + hiddenStatuses;
    return {
      state,
      readerGroups,
      isActive: activeCount > 0,
      activeCount,
      toggleLabel,
      toggleStatus,
      setCollapsed,
      reset,
      normalizeLabels,
    };
  }, [
    state,
    readerGroups,
    toggleLabel,
    toggleStatus,
    setCollapsed,
    reset,
    normalizeLabels,
  ]);

  return (
    <ApiFilterContext.Provider value={value}>
      {children}
    </ApiFilterContext.Provider>
  );
}

function sameFilter(
  a: Pick<ApiFilterState, 'labels' | 'statuses'>,
  b: Pick<ApiFilterState, 'labels' | 'statuses'>,
): boolean {
  return (
    a.labels.length === b.labels.length &&
    a.labels.every((label, i) => label.toLowerCase() === b.labels[i].toLowerCase()) &&
    ALL_STATUSES.every((status) => a.statuses[status] === b.statuses[status])
  );
}

export function useApiFilters(): ApiFilterContextValue {
  const ctx = useContext(ApiFilterContext);
  if (!ctx) {
    throw new Error('useApiFilters must be used inside ApiFilterProvider');
  }
  return ctx;
}

export function getApiFilterProps(
  item: PropSidebarItem,
): ApiFilterProps | undefined {
  const value = (item as {customProps?: Record<string, unknown>}).customProps
    ?.apiFilter;
  return value && typeof value === 'object'
    ? (value as ApiFilterProps)
    : undefined;
}

/** True if the reader can see the endpoint. Items without filter metadata are open. */
export function canAccessItem(
  item: PropSidebarItem,
  readerGroups: ReaderGroups,
): boolean {
  return canAccessGroups(getApiFilterProps(item)?.groups, readerGroups);
}

/**
 * Returns true if the filter state shows the item, and the reader can see it.
 * Items without filter metadata (guides, NERM, IIQ) are always visible.
 * A category is visible if it has a visible endpoint, or if it has no
 * endpoints at all.
 */
export function isItemVisible(
  item: PropSidebarItem,
  state: ApiFilterState,
  readerGroups: ReaderGroups,
): boolean {
  if (item.type === 'category') {
    const {visible, total} = countVisibleItems(item.items, state, readerGroups);
    return total === 0 ? !hasFilterableItems(item.items) : visible > 0;
  }
  const props = getApiFilterProps(item);
  if (!props) {
    return true;
  }
  if (!canAccessGroups(props.groups, readerGroups)) {
    return false;
  }
  if (props.deprecated && !state.statuses.deprecated) {
    return false;
  }
  if (props.experimental && !state.statuses.experimental) {
    return false;
  }
  if (!props.deprecated && !props.experimental && !state.statuses.stable) {
    return false;
  }
  if (state.labels.length > 0) {
    // Labels from a URL can have a different case than the spec.
    const selected = state.labels.map((label) => label.toLowerCase());
    return props.labels.some((label) =>
      selected.includes(label.toLowerCase()),
    );
  }
  return true;
}

/**
 * Counts the endpoints with filter metadata that the reader can see (total),
 * and how many of them the filter shows (visible). Endpoints that the reader
 * cannot see do not count, so the numbers do not tell that they exist.
 */
export function countVisibleItems(
  items: PropSidebarItem[],
  state: ApiFilterState,
  readerGroups: ReaderGroups,
): {visible: number; total: number} {
  let visible = 0;
  let total = 0;
  for (const item of items) {
    if (item.type === 'category') {
      const sub = countVisibleItems(item.items, state, readerGroups);
      visible += sub.visible;
      total += sub.total;
    } else if (getApiFilterProps(item) && canAccessItem(item, readerGroups)) {
      total += 1;
      if (isItemVisible(item, state, readerGroups)) {
        visible += 1;
      }
    }
  }
  return {visible, total};
}

/** Returns true if the tree has at least one item with filter metadata. */
export function hasFilterableItems(items: PropSidebarItem[]): boolean {
  return items.some((item) =>
    item.type === 'category'
      ? hasFilterableItems(item.items)
      : !!getApiFilterProps(item),
  );
}

/** Collects the labels of the endpoints that the reader can see, sorted by name. */
export function collectLabels(
  items: PropSidebarItem[],
  readerGroups: ReaderGroups,
): string[] {
  const labels = new Set<string>();
  const walk = (list: PropSidebarItem[]) => {
    for (const item of list) {
      if (item.type === 'category') {
        walk(item.items);
      } else if (canAccessItem(item, readerGroups)) {
        getApiFilterProps(item)?.labels.forEach((label) => labels.add(label));
      }
    }
  };
  walk(items);
  return [...labels].sort((a, b) => a.localeCompare(b));
}
