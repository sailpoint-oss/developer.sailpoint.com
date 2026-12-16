import React, {useMemo, useRef, useState} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CommunityTheme from '../community/CommunityTheme';
import RichText from '../community/RichText';
import {CommunityLinksContext} from '../community/links';
import TableOfContents from '../blog/TableOfContents';
import CompactHeader from '../shared/CompactHeader';
import ShareButton from '../shared/ShareButton';
import {blogLinks} from '../shared/links';
import type {PostSummary, VideoSummary} from '../shared/types';
import ChangeItem, {KindBadge} from './ChangeItem';
import {ReleaseFeedContext} from './feed';
import LoginGate from './LoginGate';
import SubscribeButton from './SubscribeButton';
import {matchesWords, searchWords, useSearchHighlight} from './search';
import type {ReleaseFeed, ReleaseNoteData, ReleaseSummary} from './types';
import {formatReleaseDate, KINDS, versionsText} from './types';
import Versions from './Versions';
import shared from '../shared/styles.module.css';
import styles from './releaseNotes.module.css';

/**
 * One release note, for example at /release-notes/saas/<slug>. The
 * discourse-content plugin creates a route for every note and passes its
 * feed as `feed`, the parsed note as `note`, and the list of all releases of
 * the feed as `releases`.
 *
 * Each change has an id (for example #fix-conetn-5809), so readers can link
 * to one change. Release notes do not take comments.
 */

function Neighbor({release, direction}: {release: ReleaseSummary | undefined; direction: 'newer' | 'older'}) {
  if (!release) return <span />;
  return (
    <Link to={release.path} className={clsx(styles.neighbor, direction === 'newer' && styles.neighborNewer)}>
      <span className={styles.neighborLabel}>
        {direction === 'older' && <i className="fa-solid fa-arrow-left" aria-hidden="true" />}
        {direction === 'older' ? 'Previous release' : 'Next release'}
        {direction === 'newer' && <i className="fa-solid fa-arrow-right" aria-hidden="true" />}
      </span>
      <span className={styles.neighborDate}>{formatReleaseDate(release.date)}</span>
    </Link>
  );
}

interface NoteProps {
  feed: ReleaseFeed;
  note: ReleaseNoteData;
  /** Newest first. */
  releases: ReleaseSummary[];
  posts: PostSummary[];
  videos: VideoSummary[];
}

function ReleaseNote({feed, note, releases, posts, videos}: NoteProps): JSX.Element {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const section = useMemo(() => ({label: feed.title, path: feed.path, tagHref: () => feed.path}), [feed]);
  const {release} = note;
  const links = useMemo(() => blogLinks(posts, videos, releases), [posts, videos, releases]);
  const index = releases.findIndex((r) => r.id === note.id);
  const summary = releases[index];
  const newer = index > 0 ? releases[index - 1] : undefined;
  const older = index >= 0 ? releases[index + 1] : undefined;

  // A filter for this release only. Large releases list 30 or more changes.
  const [query, setQuery] = useState('');
  const words = searchWords(query);
  const sections = release.sections.map((section) => ({
    ...section,
    shown: section.changes.filter((change) => matchesWords(change, words, versionsText(release.versions))),
  }));
  const total = sections.reduce((sum, s) => sum + s.changes.length, 0);
  const shown = sections.reduce((sum, s) => sum + s.shown.length, 0);
  const bodyRef = useRef<HTMLDivElement>(null);
  useSearchHighlight(bodyRef, words, String(shown));

  const toc = sections.map((s) => ({id: s.id, title: `${s.title} (${s.changes.length})`}));

  return (
    <CommunityLinksContext.Provider value={links}>
      <CommunityTheme className={clsx(shared.root, styles.page)}>
        <CompactHeader watch={titleRef} title={note.title} tags={[]} section={section} />
        <div className={shared.gradientBar} aria-hidden="true" />

        <div className={shared.container}>
          <div className={shared.layout}>
            <header className={shared.header}>
              <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                <Link to={feed.path}>
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" /> All {feed.name}
                </Link>
              </nav>
              <h1 ref={titleRef} className={shared.title}>
                {note.title}
              </h1>
              <div className={shared.meta}>
                <time dateTime={release.date}>{formatReleaseDate(release.date)}</time>
                <Versions versions={release.versions} all />
                {summary && (
                  <span className={styles.counts}>
                    {KINDS.filter((kind) => summary.counts[kind] > 0).map((kind) => (
                      <KindBadge key={kind} kind={kind} count={summary.counts[kind]} />
                    ))}
                  </span>
                )}
                <SubscribeButton size="small" />
                <ShareButton />
              </div>
            </header>

            <div className={shared.main}>
              {release.intro.length > 0 && (
                <div className={clsx(styles.intro, release.sections.length > 0 && styles.introMuted)}>
                  <RichText body={release.intro} variant={release.sections.length > 0 ? 'comment' : 'article'} />
                </div>
              )}

              {total > 0 && (
                <label className={styles.pageFilter}>
                  <i className="fa-solid fa-filter" aria-hidden="true" />
                  <span className={styles.srOnly}>Filter the changes in this release</span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter this release by product, issue ID or keyword"
                    autoComplete="off"
                    spellCheck={false}
                  />
                  {words.length > 0 && (
                    <span className={styles.pageFilterCount} aria-live="polite">
                      {shown} of {total}
                    </span>
                  )}
                </label>
              )}

              <div ref={bodyRef}>
                {sections.map((section) => (
                  <section key={section.id} className={styles.noteSection} aria-labelledby={section.id}>
                    <h2 id={section.id} className={styles.sectionHeading}>
                      {section.title} <span className={styles.sectionCount}>{section.changes.length}</span>
                    </h2>
                    {section.changes.length === 0 &&
                      (section.note.length > 0 ? (
                        <div className={styles.muted}>
                          <RichText body={section.note} variant="comment" />
                        </div>
                      ) : (
                        <p className={styles.muted}>Nothing in this release.</p>
                      ))}
                    {section.changes.length > 0 && section.shown.length === 0 && (
                      <p className={styles.muted}>No {section.title.toLowerCase()} match the filter.</p>
                    )}
                    <div className={styles.changeList}>
                      {section.shown.map((change) => (
                        <ChangeItem key={change.anchor} id={change.anchor} change={change} href={`#${change.anchor}`} />
                      ))}
                    </div>
                  </section>
                ))}
              </div>

              <footer className={shared.articleFooter}>
                <span className={styles.muted}>Get the next release note by email.</span>
                <span className={shared.footerActions}>
                  <SubscribeButton size="small" align="end" />
                  <ShareButton />
                </span>
              </footer>

              <nav className={styles.neighbors} aria-label="Other releases">
                <Neighbor release={older} direction="older" />
                <Neighbor release={newer} direction="newer" />
              </nav>
            </div>

            {toc.length > 0 && (
              <aside className={shared.aside}>
                <TableOfContents entries={toc} />
              </aside>
            )}
          </div>
        </div>
      </CommunityTheme>
    </CommunityLinksContext.Provider>
  );
}

/** Readers must log in to see the note (see LoginGate). */
export default function ReleaseNotePage(props: NoteProps): JSX.Element {
  const date = formatReleaseDate(props.note.release.date);
  return (
    <Layout title={`${props.feed.name} - ${date}`} description={props.feed.noteDescription.replace('{date}', date)}>
      <ReleaseFeedContext.Provider value={props.feed}>
        <LoginGate heading={`Log in to read the ${props.feed.name} of ${date}`}>
          <ReleaseNote {...props} />
        </LoginGate>
      </ReleaseFeedContext.Provider>
    </Layout>
  );
}
