import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import {
  useCurrentSidebarSiblings,
  filterDocCardListItems,
} from '@docusaurus/plugin-content-docs/client';
import DocCard from '@theme/DocCard';
import type {Props} from '@theme/DocCardList';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {
  DEFAULT_API_FILTER_STATE,
  hasFilterableItems,
  isItemVisible,
  useApiFilters,
} from '@site/src/components/ApiFilters/ApiFilterContext';
import filterStyles from '@site/src/components/ApiFilters/styles.module.css';
import styles from './styles.module.css';

function DocCardListForCurrentSidebarCategory({className}: Props) {
  const items = useCurrentSidebarSiblings();
  return <DocCardList items={items} className={className} />;
}

function DocCardListItem({item}: {item: PropSidebarItem}) {
  return (
    <article className={clsx(styles.docCardListItem, 'col col--6')}>
      <DocCard item={item} />
    </article>
  );
}

// Same as the theme-classic DocCardList, but it applies the API filter from
// the sidebar panel to cards of ISC API tags (customProps.apiFilter).
export default function DocCardList(props: Props): ReactNode {
  const {items, className} = props;
  const {state, readerGroups, isActive, reset} = useApiFilters();
  if (!items) {
    return <DocCardListForCurrentSidebarCategory {...props} />;
  }
  const filteredItems = filterDocCardListItems(items);
  const isApiList = hasFilterableItems(filteredItems);
  // Restricted endpoints are hidden from readers outside their groups even
  // when no filter is active. The total counts only what the reader can see.
  const allowedItems = isApiList
    ? filteredItems.filter((item) =>
        isItemVisible(item, DEFAULT_API_FILTER_STATE, readerGroups),
      )
    : filteredItems;
  const shownItems =
    isApiList && isActive
      ? allowedItems.filter((item) => isItemVisible(item, state, readerGroups))
      : allowedItems;

  const activeParts = [
    ...state.labels,
    ...(['stable', 'experimental', 'deprecated'] as const)
      .filter((status) => !state.statuses[status])
      .map((status) => `hide ${status}`),
  ];

  return (
    <>
      {isApiList && isActive && (
        <div className={filterStyles.filterNote} role="status">
          <span>
            Filters active: {activeParts.join(', ')}. Showing{' '}
            {shownItems.length} of {allowedItems.length}.
          </span>
          <button
            type="button"
            className={clsx('clean-btn', filterStyles.resetLink)}
            onClick={reset}>
            Reset
          </button>
        </div>
      )}
      <section className={clsx('row', className)}>
        {shownItems.map((item, index) => (
          <DocCardListItem key={index} item={item} />
        ))}
      </section>
    </>
  );
}
