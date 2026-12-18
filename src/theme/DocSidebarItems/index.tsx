import React, {memo, type ReactNode} from 'react';
import {
  DocSidebarItemsExpandedStateProvider,
  useVisibleSidebarItems,
} from '@docusaurus/plugin-content-docs/client';
import DocSidebarItem from '@theme/DocSidebarItem';
import type {Props} from '@theme/DocSidebarItems';
import ApiFilterPanel from '@site/src/components/ApiFilters/ApiFilterPanel';
import {hasFilterableItems} from '@site/src/components/ApiFilters/ApiFilterContext';

// Same as the theme-classic DocSidebarItems, but it adds the API filter panel
// at the top of a sidebar that has ISC API endpoints (customProps.apiFilter).
// It is used by the desktop and the mobile sidebar.
function DocSidebarItems({items, ...props}: Props): ReactNode {
  const visibleItems = useVisibleSidebarItems(items, props.activePath);
  const showFilterPanel = props.level === 1 && hasFilterableItems(items);
  return (
    <DocSidebarItemsExpandedStateProvider>
      {showFilterPanel && <ApiFilterPanel items={items} />}
      {visibleItems.map((item, index) => (
        <DocSidebarItem key={index} item={item} index={index} {...props} />
      ))}
    </DocSidebarItemsExpandedStateProvider>
  );
}

export default memo(DocSidebarItems);
