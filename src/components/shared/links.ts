/**
 * Keeps readers on the blog. Post bodies come from Discourse, so their links
 * point at forum URLs. These rules change them to blog URLs where the blog
 * has a page for the target.
 */
import type {CommunityLinks, ResolvedLink} from '../community/links';
import {DISCOURSE_BASE, DISCOURSE_ORIGIN, LEGACY_DISCOURSE_BASE} from '../community/types';
import {RELEASE_FEED_LIST} from '../release-notes/types';

export const BLOG_PATH = '/blog';
export const VIDEOS_PATH = '/videos';

export const tagPath = (tag: string) => `${BLOG_PATH}?tag=${encodeURIComponent(tag)}`;
export const videoTagPath = (tag: string) => `${VIDEOS_PATH}?tag=${encodeURIComponent(tag)}`;
export const authorPath = (username: string) => `${BLOG_PATH}/author/${encodeURIComponent(username)}`;
/** The member's profile on the forum. */
export const forumProfileUrl = (username: string) =>
  `${DISCOURSE_BASE}/u/${encodeURIComponent(username)}/summary`;

const SITE_HOST = 'developer.sailpoint.com';

/**
 * Forum addresses that links in post bodies can use: where the forum is now,
 * and where it was before it had its own domain.
 */
const FORUM_BASES = [...new Set([DISCOURSE_BASE, LEGACY_DISCOURSE_BASE])];

// Paths inside the forum, after the forum base.
const TOPIC = /^\/t\/(?:[^/]+\/)?(\d+)(?:\/(\d+))?\/?(?:[?#].*)?$/;
const BLOG_CATEGORY = /^\/c\/(?:content\/)?community-blog(?:\/125)?\/?$/;
const VIDEO_CATEGORY = /^\/c\/(?:content\/)?video-library(?:\/127)?\/?$/;
/**
 * The category of each release notes feed, for example
 * /c/announcements/va-release-notes/222 or /c/va-release-notes.
 */
const RELEASE_NOTES_CATEGORIES = RELEASE_FEED_LIST.map((feed) => {
  const [parent, slug, id] = feed.categoryPath.split('/');
  return {pattern: new RegExp(`^/c/(?:${parent}/)?${slug}(?:/${id})?/?$`), path: feed.path};
});
const TAG = /^\/tag\/([^/?#]+)/;

/** The path inside the forum ("/t/slug/123"), or null for a URL outside it. */
function forumPath(url: string): string | null {
  for (const base of FORUM_BASES) {
    if (url === base) return '/';
    if (url.startsWith(base) && '/?#'.includes(url.charAt(base.length))) return url.slice(base.length) || '/';
  }
  return null;
}

/**
 * Returns the URL to use for a link in a post body, and whether it leaves
 * the site (and opens in a new tab).
 */
function resolveLink(href: string, postPaths: Record<number, string>): ResolvedLink {
  if (/^[#?]/.test(href)) return {href, external: false};
  // Discourse writes links to its own pages as paths. They are paths on the
  // forum host, except old "/discuss/..." paths from before the move.
  const legacy = new URL(LEGACY_DISCOURSE_BASE);
  const isLegacyPath = href === legacy.pathname || href.startsWith(`${legacy.pathname}/`);
  let url: URL;
  try {
    url = new URL(href, isLegacyPath ? legacy.origin : DISCOURSE_ORIGIN);
  } catch {
    return {href, external: false};
  }
  if (url.protocol !== 'https:' && url.protocol !== 'http:') return {href, external: false};

  const path = forumPath(url.href.replace(/^http:/, 'https:'));
  if (path !== null) {
    const topic = path.match(TOPIC);
    if (topic && postPaths[Number(topic[1])]) {
      const postNumber = Number(topic[2] ?? 1);
      return {href: postPaths[Number(topic[1])] + (postNumber > 1 ? `#post-${postNumber}` : ''), external: false};
    }
    if (BLOG_CATEGORY.test(path)) return {href: BLOG_PATH, external: false};
    if (VIDEO_CATEGORY.test(path)) return {href: VIDEOS_PATH, external: false};
    const releaseNotes = RELEASE_NOTES_CATEGORIES.find((category) => category.pattern.test(path));
    if (releaseNotes) return {href: releaseNotes.path, external: false};
    const tag = path.match(TAG);
    if (tag) return {href: tagPath(decodeURIComponent(tag[1])), external: false};

    // Other forum pages (other topics, file downloads) keep a full URL on the
    // forum as it is now, so they also work from localhost. They open in the
    // same tab, like the rest of the site.
    return {href: `${DISCOURSE_BASE}${path === '/' ? '' : path}`, external: false};
  }

  if (url.hostname === SITE_HOST) return {href: `${url.pathname}${url.search}${url.hash}` || '/', external: false};
  return {href, external: true};
}

type Linkable = {id: number; path: string; author: {username: string}};
/** A topic with a page on the site but no author page, for example a release note. */
type Routed = {id: number; path: string};

/**
 * The link rules for blog and video pages. Give them to the community
 * components with <CommunityLinksContext.Provider value={blogLinks(posts, videos)}>.
 *
 * - Links to posts and videos on the site go to their page.
 * - Links to `others` (for example release notes) go to their page too.
 * - Members who made a post or video link to their author page.
 */
export function blogLinks(posts: Linkable[], videos: Linkable[] = [], others: Routed[] = []): CommunityLinks {
  const all = [...posts, ...videos];
  const postPaths: Record<number, string> = Object.fromEntries([...others, ...all].map((p) => [p.id, p.path]));
  const authors = new Set(all.map((p) => p.author.username));
  return {
    resolveHref: (href) => resolveLink(href, postPaths),
    profileHref: (username) => (authors.has(username) ? authorPath(username) : null),
  };
}
