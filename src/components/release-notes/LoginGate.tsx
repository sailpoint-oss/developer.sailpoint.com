import React from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import CommunityTheme from '../community/CommunityTheme';
import {logIn, useForumUser} from '../community/forum';
import {useReleaseFeed} from './feed';
import shared from '../shared/styles.module.css';
import styles from './releaseNotes.module.css';

/**
 * Shows the release notes only to readers who are logged in. Other readers
 * get a "Log in" button, which returns them to the same page.
 *
 * This is a soft gate: the notes are public on the forum, and the page data
 * is in the files that the browser loads. The gate keeps the notes out of the
 * static HTML, and the robots meta tag keeps search engines from indexing the
 * pages. The sitemap leaves out /release-notes (docusaurus.config.ts).
 *
 * The children mount only after the forum confirms the session, so their
 * effects (for example the load of the search index) run only for readers
 * who are logged in.
 */
export default function LoginGate({
  heading,
  children,
}: {
  heading?: string;
  children: React.ReactNode;
}): JSX.Element {
  const user = useForumUser();
  const feed = useReleaseFeed();
  return (
    <>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      {user ? (
        children
      ) : (
        <CommunityTheme className={clsx(shared.root, styles.page)}>
          <div className={shared.gradientBar} aria-hidden="true" />
          {/* `undefined`: the session check is still running. The static HTML
              also has this state, so a reader who is logged in sees no gate. */}
          <div className={styles.gate} aria-busy={user === undefined}>
            {user === null && (
              <div className={styles.gateCard}>
                <i
                  className={clsx('fa-solid fa-lock', styles.gateIcon)}
                  aria-hidden="true"
                />
                <h1 className={styles.gateTitle}>{heading ?? `Log in to read the ${feed.name}`}</h1>
                <p className={styles.gateText}>
                  Log in with your SailPoint account to see every new feature,
                  enhancement and fix, search all releases, and subscribe to new
                  release notes.
                </p>
                <button
                  type="button"
                  className={styles.gateButton}
                  onClick={logIn}>
                  Log in
                </button>
              </div>
            )}
          </div>
        </CommunityTheme>
      )}
    </>
  );
}
