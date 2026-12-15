import React, {type ReactNode, useMemo} from 'react';
import clsx from 'clsx';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {
  collectLabels,
  countVisibleItems,
  useApiFilters,
  type ApiStatus,
} from './ApiFilterContext';
import styles from './styles.module.css';

const STATUS_OPTIONS: {status: ApiStatus; label: string; icon?: string}[] = [
  {status: 'stable', label: 'Stable'},
  {status: 'experimental', label: 'Experimental', icon: styles.iconExperimental},
  {status: 'deprecated', label: 'Deprecated', icon: styles.iconDeprecated},
];

export default function ApiFilterPanel({
  items,
}: {
  items: PropSidebarItem[];
}): ReactNode {
  const {state, isActive, activeCount, toggleLabel, toggleStatus, setCollapsed, reset} =
    useApiFilters();

  const labels = useMemo(() => {
    // Keep selected labels in the list, so that the user can clear them
    // even if the spec no longer has them.
    const all = new Set([...collectLabels(items), ...state.labels]);
    return [...all].sort((a, b) => a.localeCompare(b));
  }, [items, state.labels]);

  const {visible, total} = useMemo(
    () => countVisibleItems(items, state),
    [items, state],
  );

  return (
    <li className={clsx('menu__list-item', styles.panel)}>
      <button
        type="button"
        className={clsx('clean-btn', styles.header)}
        aria-expanded={!state.collapsed}
        onClick={() => setCollapsed(!state.collapsed)}>
        <span
          className={clsx(styles.caret, {[styles.caretOpen]: !state.collapsed})}
          aria-hidden="true"
        />
        <span className={styles.title}>Filter APIs</span>
        {isActive && <span className={styles.countBadge}>{activeCount}</span>}
      </button>

      {isActive && state.collapsed && (
        <div className={styles.summary}>
          Showing {visible} of {total} endpoints ·{' '}
          <button type="button" className={clsx('clean-btn', styles.resetLink)} onClick={reset}>
            Reset
          </button>
        </div>
      )}

      {!state.collapsed && (
        <div className={styles.body}>
          {labels.length > 0 && (
            <fieldset className={styles.group}>
              <legend className={styles.groupTitle}>Labels</legend>
              {labels.map((label) => (
                <label key={label} className={styles.option}>
                  <input
                    type="checkbox"
                    checked={state.labels.includes(label)}
                    onChange={() => toggleLabel(label)}
                  />
                  <span className={styles.labelPill}>{label}</span>
                </label>
              ))}
            </fieldset>
          )}

          <fieldset className={styles.group}>
            <legend className={styles.groupTitle}>Status</legend>
            {STATUS_OPTIONS.map(({status, label, icon}) => (
              <label key={status} className={styles.option}>
                <input
                  type="checkbox"
                  checked={state.statuses[status]}
                  onChange={() => toggleStatus(status)}
                />
                <span>{label}</span>
                {icon && <span className={icon} aria-hidden="true" />}
              </label>
            ))}
          </fieldset>

          <div className={styles.footer}>
            <span>
              {visible} of {total} endpoints
            </span>
            <button
              type="button"
              className={clsx('clean-btn', styles.resetLink)}
              onClick={reset}
              disabled={!isActive}>
              Reset
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

/** Small pill that shows one label next to an endpoint name. */
export function ApiLabelPill({label}: {label: string}): ReactNode {
  return <span className={styles.labelPill}>{label}</span>;
}
