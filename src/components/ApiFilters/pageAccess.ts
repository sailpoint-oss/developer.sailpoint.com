import {useCallback} from 'react';
import {useDocsSidebar} from '@docusaurus/plugin-content-docs/client';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {
  countVisibleItems,
  DEFAULT_API_FILTER_STATE,
  hasFilterableItems,
  isIscApiPath,
  useApiFilters,
  type ReaderGroups,
} from './ApiFilterContext';

/**
 * - `allowed`: the reader can see the page.
 * - `checking`: the page is restricted, and the site still asks the forum
 *   who the reader is.
 * - `denied`: the page is restricted, and the reader is not in its groups.
 */
export type PageAccess = 'allowed' | 'checking' | 'denied';

/** The sidebar item of a page: an endpoint link, or a tag category. */
function findPageItem(
  items: PropSidebarItem[],
  permalink: string,
): PropSidebarItem | undefined {
  for (const item of items) {
    if (item.type !== 'html' && item.href === permalink) {
      return item;
    }
    if (item.type === 'category') {
      const found = findPageItem(item.items, permalink);
      if (found) {
        return found;
      }
    }
  }
  return undefined;
}

/**
 * An endpoint page is restricted when its endpoint has Discourse groups. A
 * tag page is restricted when every endpoint of the tag has Discourse groups.
 * Other pages are always allowed, so they never wait for the forum.
 */
function pageAccess(
  item: PropSidebarItem | undefined,
  readerGroups: ReaderGroups,
): PageAccess {
  const items = item?.type === 'category' ? item.items : item ? [item] : [];
  const visibleTo = (groups: ReaderGroups) =>
    countVisibleItems(items, DEFAULT_API_FILTER_STATE, groups).total;
  // A reader in no group sees the public endpoints.
  if (!hasFilterableItems(items) || visibleTo([]) > 0) {
    return 'allowed';
  }
  if (readerGroups === undefined) {
    return 'checking';
  }
  return visibleTo(readerGroups) > 0 ? 'allowed' : 'denied';
}

/**
 * Returns a function that tells if the reader can see an ISC API page of the
 * current sidebar, from its permalink. Pages outside the ISC API sidebar are
 * always allowed.
 */
export function usePageAccess(): (permalink: string) => PageAccess {
  const sidebar = useDocsSidebar();
  const {readerGroups} = useApiFilters();
  return useCallback(
    (permalink: string) => {
      if (!sidebar || !isIscApiPath(permalink)) {
        return 'allowed';
      }
      return pageAccess(findPageItem(sidebar.items, permalink), readerGroups);
    },
    [sidebar, readerGroups],
  );
}
