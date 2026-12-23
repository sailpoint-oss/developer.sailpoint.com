/**
 * Custom navbar item type: `custom-megaDropdown`.
 *
 * Renders a top-level navbar dropdown as a wide, multi-column "mega menu"
 * panel (inspired by https://github.com/PaloAltoNetworks/pan.dev) while keeping
 * our existing top-level sections. Instead of the default flat `items` list,
 * a mega dropdown takes a `groups` array where each group is a column:
 *
 *   {
 *     type: 'custom-megaDropdown',
 *     label: 'Tools',
 *     position: 'left',
 *     groups: [
 *       { label: 'SDKs & CLI', items: [{ label, to }, ...] },
 *       { label: 'Utilities',  items: [{ label, to }, ...] },
 *     ],
 *   }
 *
 * A group with no `label` renders as a clean single column with no heading.
 * Each item is a standard navbar link config (`to`, `href`, `label`, etc.) and
 * is passed straight through to NavbarNavLink, so internal + external links,
 * active states and prefetching all behave exactly like normal dropdown links.
 */
import React, {useState, useRef, useEffect, useMemo} from 'react';
import clsx from 'clsx';
import {
  useCollapsible,
  Collapsible,
  isRegexpStringMatch,
} from '@docusaurus/theme-common';
import {isSamePath, useLocalPathname} from '@docusaurus/theme-common/internal';
import NavbarNavLink from '@theme/NavbarItem/NavbarNavLink';
import {
  isIscApiPath,
  parseFilterFromSearch,
  useApiFilters,
} from '@site/src/components/ApiFilters/ApiFilterContext';
import {useLabelAccess} from '@site/src/components/ApiFilters/labelAccess';
import styles from './styles.module.css';

// ── MegaNav style switcher ────────────────────────────────────────────────
// Try a different desktop look by changing this value, then reload the page.
//   'default'   – the original plain columns (no color)
//   'cards'     – each column is a tinted card with a colored accent edge
//   'accent'    – colored top rule + colored group titles and link hovers
//   'spotlight' – bold solid-color header block per column
const MEGANAV_VARIANT = 'accent';

// Path part of a `to` value. The query and hash do not change which page
// the link opens, for example `/docs/api?labels=SAF` is still `/docs/api`.
function toPathname(to) {
  return typeof to === 'string' ? to.split(/[?#]/)[0] : to;
}

// Labels from the filter parameters in a `to` value, or undefined if the
// link has no filter. For example `/docs/api?labels=SAF` gives ['saf'].
function linkFilterLabels(to) {
  if (typeof to !== 'string' || !to.includes('?')) {
    return undefined;
  }
  const filter = parseFilterFromSearch(to.slice(to.indexOf('?')).split('#')[0]);
  return filter?.labels.map((label) => label.toLowerCase());
}

function sameLabels(a, b) {
  const lowerB = b.map((label) => label.toLowerCase());
  return a.length === lowerB.length && a.every((label) => lowerB.includes(label));
}

// True if a link in `groups` other than `item` goes to a page path that is
// longer than the path of `item` and contains the current page. For example,
// on /docs/api/getting-started the "Getting Started" link wins over /docs/api.
function hasMoreSpecificLink(groups, item, pathname) {
  const ownPath = toPathname(item.to);
  return groups.some((group) =>
    (group.items ?? []).some((other) => {
      const otherPath = toPathname(other.to);
      return (
        other !== item &&
        typeof otherPath === 'string' &&
        otherPath.length > ownPath.length &&
        (pathname === otherPath || pathname.startsWith(`${otherPath}/`))
      );
    }),
  );
}

// Several dropdown links can open the same ISC API page with a different
// filter. Such a link is active only on ISC API pages, and only when the
// selected labels are the labels in its URL. The status part of the filter
// does not count. If a more specific link in the dropdown matches the page,
// the filter link is not active. Other links keep the default NavLink behavior.
function useNavLinkProps(item, groups) {
  const {state} = useApiFilters();
  const linkLabels = linkFilterLabels(item.to);
  if (!linkLabels) {
    return item;
  }
  return {
    ...item,
    isActive: (match, location) =>
      !!match &&
      isIscApiPath(location.pathname) &&
      !hasMoreSpecificLink(groups, item, location.pathname) &&
      sameLabels(linkLabels, state.labels),
  };
}

function MegaNavLink({item, groups, ...props}) {
  return <NavbarNavLink {...useNavLinkProps(item, groups)} {...props} />;
}

function isItemActive(item, localPathname) {
  if (isSamePath(toPathname(item.to), localPathname)) {
    return true;
  }
  if (isRegexpStringMatch(item.activeBaseRegex, localPathname)) {
    return true;
  }
  if (item.activeBasePath && localPathname.startsWith(item.activeBasePath)) {
    return true;
  }
  return false;
}

function containsActiveItems(groups, localPathname) {
  return groups.some((group) =>
    (group.items ?? []).some((item) => isItemActive(item, localPathname)),
  );
}

function MegaDropdownItemDesktop({groups = [], position, className, ...props}) {
  const dropdownRef = useRef(null);
  const [showDropdown, setShowDropdown] = useState(false);

  // Close the panel when clicking/tapping outside of it. Hover open/close is
  // handled by Infima's `dropdown--hoverable` CSS; this covers keyboard/touch.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!dropdownRef.current || dropdownRef.current.contains(event.target)) {
        return;
      }
      setShowDropdown(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  return (
    <div
      ref={dropdownRef}
      className={clsx('navbar__item', 'dropdown', 'dropdown--hoverable', {
        'dropdown--right': position === 'right',
        'dropdown--show': showDropdown,
      })}
    >
      <NavbarNavLink
        aria-haspopup="true"
        aria-expanded={showDropdown}
        role="button"
        href={props.to ? undefined : '#'}
        className={clsx('navbar__link', className)}
        {...props}
        onClick={props.to ? undefined : (e) => e.preventDefault()}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            setShowDropdown((show) => !show);
          }
        }}
      >
        {props.children ?? props.label}
      </NavbarNavLink>
      <div
        className={clsx('dropdown__menu', styles.megaPanel)}
        data-meganav={MEGANAV_VARIANT}
      >
        <div className={styles.megaPanelInner}>
          {groups.map((group, groupIdx) => (
            <div className={styles.megaColumn} key={groupIdx}>
              {group.label && (
                <div className={styles.megaColumnTitle}>{group.label}</div>
              )}
              {group.description && (
                <div className={styles.megaColumnDesc}>{group.description}</div>
              )}
              <ul className={styles.megaColumnList}>
                {(group.items ?? []).map((item, itemIdx) => (
                  <li key={itemIdx}>
                    <MegaNavLink
                      item={item}
                      groups={groups}
                      className="dropdown__link"
                      activeClassName="dropdown__link--active"
                      onClick={() => setShowDropdown(false)}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MegaDropdownItemMobile({
  groups = [],
  className,
  position, // destructured so it isn't spread onto the link
  onClick,
  ...props
}) {
  const localPathname = useLocalPathname();
  const containsActive = containsActiveItems(groups, localPathname);
  const {collapsed, toggleCollapsed, setCollapsed} = useCollapsible({
    initialState: () => !containsActive,
  });
  // Expand the section if it becomes active after a navigation.
  useEffect(() => {
    if (containsActive) {
      setCollapsed(!containsActive);
    }
  }, [localPathname, containsActive, setCollapsed]);

  return (
    <li className={clsx('menu__list-item', {'menu__list-item--collapsed': collapsed})}>
      <NavbarNavLink
        role="button"
        className={clsx(
          'menu__link menu__link--sublist menu__link--sublist-caret',
          className,
        )}
        {...props}
        onClick={(e) => {
          e.preventDefault();
          toggleCollapsed();
        }}
      >
        {props.children ?? props.label}
      </NavbarNavLink>
      <Collapsible lazy as="ul" className="menu__list" collapsed={collapsed}>
        {groups.map((group, groupIdx) => (
          <React.Fragment key={groupIdx}>
            {group.label && (
              <li className={styles.mobileGroupTitle}>{group.label}</li>
            )}
            {group.description && (
              <li className={styles.mobileGroupDesc}>{group.description}</li>
            )}
            {(group.items ?? []).map((item, itemIdx) => (
              <li className="menu__list-item" key={itemIdx}>
                <MegaNavLink
                  item={item}
                  groups={groups}
                  className="menu__link"
                  activeClassName="menu__link--active"
                  onClick={onClick}
                />
              </li>
            ))}
          </React.Fragment>
        ))}
      </Collapsible>
    </li>
  );
}

// Drops the filter links whose labels are restricted to Discourse groups
// that the reader is not in, for example `/docs/api?labels=SAF` when the SAF
// endpoints have a `user-group` in the spec. Other links stay.
function useAccessibleGroups(groups) {
  const canUseLabel = useLabelAccess();
  return useMemo(
    () =>
      (groups ?? []).map((group) => ({
        ...group,
        items: (group.items ?? []).filter((item) =>
          (linkFilterLabels(item.to) ?? []).every(canUseLabel),
        ),
      })),
    [groups, canUseLabel],
  );
}

export default function MegaDropdownNavbarItem({mobile = false, groups, ...props}) {
  const Comp = mobile ? MegaDropdownItemMobile : MegaDropdownItemDesktop;
  const accessibleGroups = useAccessibleGroups(groups);
  return <Comp groups={accessibleGroups} {...props} />;
}
