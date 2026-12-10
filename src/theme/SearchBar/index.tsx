/**
 * Replaces the DocSearch bar from @docusaurus/theme-search-algolia.
 *
 * DocSearch shows one flat list, so the many generated SDK pages push API
 * endpoints, blog posts and videos out of the results. This search shows a
 * section for each content type (APIs first) and lets the reader search in
 * one type only (DEVREL-3571).
 *
 * It reads appId, apiKey, indexName and placeholder from themeConfig.algolia.
 * The index and its content_type attribute come from
 * scripts/algolia/crawler.js.
 */
import React, {lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {SearchConfig} from './algolia';
import styles from './styles.module.css';

const SearchModal = lazy(() => import('./SearchModal'));

interface AlgoliaThemeConfig extends SearchConfig {
  placeholder?: string;
}

function isEditable(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  if (!el) return false;
  return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
}

export default function SearchBar(): JSX.Element | null {
  const {siteConfig} = useDocusaurusContext();
  const algolia = (siteConfig.themeConfig as {algolia?: AlgoliaThemeConfig}).algolia;
  // Some site configs (docusaurus.config.minified.ts) have no search.
  if (!algolia?.appId) return null;
  return <Search algolia={algolia} />;
}

function Search({algolia}: {algolia: AlgoliaThemeConfig}): JSX.Element {
  const placeholder = algolia.placeholder ?? 'Search';

  const [open, setOpen] = useState(false);
  const [initialQuery, setInitialQuery] = useState('');
  const [shortcut, setShortcut] = useState('Ctrl');
  const button = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    button.current?.focus();
  }, []);

  useEffect(() => {
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut('⌘');

    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setInitialQuery('');
        setOpen((value) => !value);
      } else if (event.key === '/' && !isEditable(event.target)) {
        event.preventDefault();
        setInitialQuery('');
        setOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Typing a letter on the closed button opens the search with that letter.
  const onButtonKeyDown = (event: React.KeyboardEvent) => {
    if (event.key.length === 1 && /\S/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      setInitialQuery(event.key);
      setOpen(true);
    }
  };

  const config = useMemo<SearchConfig>(
    () => ({appId: algolia.appId, apiKey: algolia.apiKey, indexName: algolia.indexName}),
    [algolia.appId, algolia.apiKey, algolia.indexName],
  );

  return (
    <>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-label={placeholder}
        aria-haspopup="dialog"
        onClick={() => {
          setInitialQuery('');
          setOpen(true);
        }}
        onKeyDown={onButtonKeyDown}>
        <i className={clsx('fa-solid fa-magnifying-glass', styles.buttonIcon)} aria-hidden="true" />
        <span className={styles.buttonText}>Search</span>
        <span className={styles.buttonKeys} aria-hidden="true">
          <kbd>{shortcut}</kbd>
          <kbd>K</kbd>
        </span>
      </button>
      {open && (
        <Suspense fallback={null}>
          <SearchModal config={config} placeholder={placeholder} initialQuery={initialQuery} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
