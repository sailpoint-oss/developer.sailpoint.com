import React, {useMemo, useRef} from 'react';
import clsx from 'clsx';
import {isProductTag, productsFirst, tagLabel} from '../shared/productTags';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CommunityTheme from '../community/CommunityTheme';
import RichText from '../community/RichText';
import Comments from '../community/Comments';
import NotificationButton from '../community/NotificationButton';
import {CommunityLinksContext} from '../community/links';
import TableOfContents from './TableOfContents';
import CompactHeader from '../shared/CompactHeader';
import ShareButton from '../shared/ShareButton';
import type {PostSummary, Topic} from '../shared/types';
import {BLOG_CATEGORY_ID, formatLongDate} from '../shared/types';
import {authorPath, blogLinks, tagPath} from '../shared/links';
import styles from '../shared/styles.module.css';

/**
 * One blog post at /blog/<slug>. The discourse-content plugin creates a
 * route for every Community Blog topic and passes its snapshot as `topic`,
 * and the list of all posts as `posts`.
 */
export default function PostPage({
  topic,
  posts,
}: {
  topic: Topic;
  posts: PostSummary[];
}): JSX.Element {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const article = topic.posts[0];
  const comments = topic.posts.length - 1;
  const links = useMemo(() => blogLinks(posts), [posts]);
  const toc = [...topic.toc, {id: 'discussion', title: 'Discussion'}];

  return (
    <Layout
      title={topic.title}
      description="Community blog post on the SailPoint Developer Community.">
      <CommunityLinksContext.Provider value={links}>
        <CommunityTheme className={styles.root}>
          <CompactHeader
            watch={titleRef}
            title={topic.title}
            tags={topic.tags}
          />
          <div className={styles.gradientBar} aria-hidden="true" />

          <div className={styles.container}>
            <div className={styles.layout}>
              <header className={styles.header}>
                <h1 ref={titleRef} className={styles.title}>
                  {topic.title}
                </h1>
                <div className={styles.meta}>
                  <Link
                    className={styles.byline}
                    to={authorPath(article.username)}
                    title={`More posts by ${article.name}`}>
                    <img src={article.avatar} alt="" width={40} height={40} />
                    <span>{article.name}</span>
                  </Link>
                  <time dateTime={topic.createdAt} suppressHydrationWarning>
                    {formatLongDate(topic.createdAt)}
                  </time>
                  <span>{topic.readMinutes} min read</span>
                  <span className={styles.tags}>
                    {productsFirst(topic.tags).map((tag) => (
                      <Link key={tag} className={clsx(styles.tag, isProductTag(tag) && styles.productTag)} to={tagPath(tag)}>
                        {tagLabel(tag)}
                      </Link>
                    ))}
                  </span>
                  <a className={styles.commentCount} href="#discussion">
                    <i className="fa-solid fa-comment" aria-hidden="true" />{' '}
                    {comments} {comments === 1 ? 'comment' : 'comments'}
                  </a>
                  <ShareButton />
                </div>
              </header>

              <div className={styles.main}>
                {topic.hero && (
                  <img
                    className={styles.hero}
                    src={topic.hero.src}
                    alt={topic.hero.alt}
                    width={1672}
                    height={941}
                  />
                )}

                {/* The Algolia crawler (scripts/algolia/crawler.js) indexes
                    the text in .search-post-body and reads the data-search-*
                    attributes. Comments stay outside, so they are not indexed. */}
                <div
                  className="search-post-body"
                  data-search-date={topic.createdAt}
                  data-search-author={article.name}
                  data-search-image={topic.hero?.src ?? topic.thumbnail ?? ''}
                  data-search-tags={topic.tags.join(',')}>
                  <RichText body={article.body} />
                </div>

                {/* Readers decide to share or subscribe after they finish, so
                    the end of the article repeats the tags and the actions. */}
                <footer className={styles.articleFooter}>
                  <span className={styles.tags}>
                    {productsFirst(topic.tags).map((tag) => (
                      <Link key={tag} className={clsx(styles.tag, isProductTag(tag) && styles.productTag)} to={tagPath(tag)}>
                        {tagLabel(tag)}
                      </Link>
                    ))}
                  </span>
                  <span className={styles.footerActions}>
                    <NotificationButton
                      target={{type: 'category', id: BLOG_CATEGORY_ID}}
                      noun={{one: 'blog', many: 'blogs'}}
                      size="small"
                      align="end"
                    />
                    <ShareButton />
                  </span>
                </footer>

                <Comments topicId={topic.id} comments={topic.posts.slice(1)} />
              </div>

              <aside className={styles.aside}>
                <TableOfContents entries={toc} />
              </aside>
            </div>
          </div>
        </CommunityTheme>
      </CommunityLinksContext.Provider>
    </Layout>
  );
}
