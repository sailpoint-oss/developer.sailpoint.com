import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';

/**
 * Filter metadata that `createDocItem` in plugins.ts adds to each ISC API
 * sidebar item as `customProps.apiFilter`.
 */
export type ApiFilterProps = {
  labels: string[];
  deprecated: boolean;
  experimental: boolean;
};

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

type ApiFilterContextValue = {
  state: ApiFilterState;
  isActive: boolean;
  activeCount: number;
  toggleLabel: (label: string) => void;
  toggleStatus: (status: ApiStatus) => void;
  setCollapsed: (collapsed: boolean) => void;
  reset: () => void;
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

export function ApiFilterProvider({children}: {children: ReactNode}) {
  // The first render uses the default state on the server and in the browser.
  // The stored state loads after hydration, so the HTML from SSR stays valid.
  const [state, setState] = useState<ApiFilterState>(DEFAULT_API_FILTER_STATE);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setState(readStoredState());
    setLoaded(true);
  }, []);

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

  const value = useMemo<ApiFilterContextValue>(() => {
    const hiddenStatuses = Object.values(state.statuses).filter((v) => !v)
      .length;
    const activeCount = state.labels.length + hiddenStatuses;
    return {
      state,
      isActive: activeCount > 0,
      activeCount,
      toggleLabel,
      toggleStatus,
      setCollapsed,
      reset,
    };
  }, [state, toggleLabel, toggleStatus, setCollapsed, reset]);

  return (
    <ApiFilterContext.Provider value={value}>
      {children}
    </ApiFilterContext.Provider>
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

/**
 * Returns true if the filter state shows the item.
 * Items without filter metadata (guides, NERM, IIQ) are always visible.
 */
export function isItemVisible(
  item: PropSidebarItem,
  state: ApiFilterState,
): boolean {
  if (item.type === 'category') {
    const {visible, total} = countVisibleItems(item.items, state);
    return total === 0 || visible > 0;
  }
  const props = getApiFilterProps(item);
  if (!props) {
    return true;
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
    return props.labels.some((label) => state.labels.includes(label));
  }
  return true;
}

/** Counts the endpoints with filter metadata, and how many of them are visible. */
export function countVisibleItems(
  items: PropSidebarItem[],
  state: ApiFilterState,
): {visible: number; total: number} {
  let visible = 0;
  let total = 0;
  for (const item of items) {
    if (item.type === 'category') {
      const sub = countVisibleItems(item.items, state);
      visible += sub.visible;
      total += sub.total;
    } else if (getApiFilterProps(item)) {
      total += 1;
      if (isItemVisible(item, state)) {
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

/** Collects all labels in the tree, sorted by name. */
export function collectLabels(items: PropSidebarItem[]): string[] {
  const labels = new Set<string>();
  const walk = (list: PropSidebarItem[]) => {
    for (const item of list) {
      if (item.type === 'category') {
        walk(item.items);
      } else {
        getApiFilterProps(item)?.labels.forEach((label) => labels.add(label));
      }
    }
  };
  walk(items);
  return [...labels].sort((a, b) => a.localeCompare(b));
}
