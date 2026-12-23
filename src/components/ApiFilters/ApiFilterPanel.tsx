import React, {type ReactNode, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import type {PropSidebarItem} from '@docusaurus/plugin-content-docs';
import {
  buildFilterUrl,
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
  const {
    state,
    readerGroups,
    isActive,
    activeCount,
    toggleLabel,
    toggleStatus,
    setCollapsed,
    reset,
    normalizeLabels,
  } = useApiFilters();

  const labels = useMemo(
    () => collectLabels(items, readerGroups),
    [items, readerGroups],
  );

  // A label from a URL can have another case ("saf") or not exist. Use the
  // spelling from the spec and drop unknown labels. Wait for the reader's
  // groups: until then, the labels of restricted endpoints are not known.
  useEffect(() => {
    if (readerGroups !== undefined) {
      normalizeLabels(labels);
    }
  }, [labels, state.labels, readerGroups, normalizeLabels]);

  const {visible, total} = useMemo(
    () => countVisibleItems(items, state, readerGroups),
    [items, state, readerGroups],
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
            <span className={styles.footerActions}>
              <CopyLinkButton disabled={!isActive} />
              <button
                type="button"
                className={clsx('clean-btn', styles.resetLink)}
                onClick={reset}
                disabled={!isActive}>
                Reset
              </button>
            </span>
          </div>
        </div>
      )}
    </li>
  );
}

/** Copies the URL of the current page with the filter to the clipboard. */
function CopyLinkButton({disabled}: {disabled: boolean}): ReactNode {
  const {state} = useApiFilters();
  const [message, setMessage] = useState<'idle' | 'copied' | 'failed'>('idle');
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const url = buildFilterUrl(state);
    try {
      await navigator.clipboard.writeText(url);
      setMessage('copied');
    } catch {
      // The clipboard can be blocked, for example on http. Show the URL instead.
      window.prompt('Copy this link:', url);
      setMessage('failed');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage('idle'), 2000);
  };

  return (
    <button
      type="button"
      className={clsx('clean-btn', styles.resetLink)}
      onClick={copy}
      disabled={disabled}
      title="Copy a link to these filtered APIs">
      {message === 'copied' ? 'Copied' : 'Copy link'}
      <span className={styles.srOnly} aria-live="polite">
        {message === 'copied' ? 'Link copied to the clipboard' : ''}
      </span>
    </button>
  );
}

/** Small pill that shows one label next to an endpoint name. */
export function ApiLabelPill({label}: {label: string}): ReactNode {
  return <span className={styles.labelPill}>{label}</span>;
}
