/**
 * Discourse is the content store for community pages. The reader never sees
 * the forum: this module calls the Discourse API from our own pages.
 *
 * The forum session is the site session. The browser sends the forum session
 * cookie with these requests when the page and the forum are on the same site
 * (sailpoint.com): either the same origin (developer.sailpoint.com/discuss) or
 * a subdomain (community.sailpoint.com). On a subdomain, the forum must allow
 * this origin in its CORS settings. On localhost the browser does not send the
 * cookie, so the page acts as if the reader is logged out.
 */
import {useEffect, useState} from 'react';
import {DISCOURSE_BASE, DISCOURSE_ORIGIN, SITE_API} from './types';

/** A forum group that the reader is a member of. */
export interface ForumGroup {
  id: number;
  name: string;
}

export interface ForumUser {
  id: number;
  username: string;
  name: string;
  avatar: string;
  admin: boolean;
  moderator: boolean;
  /** The groups the reader is a member of and can see. */
  groups: ForumGroup[];
}

/** A reply that Discourse returns after the reader posts one. */
export interface NewReply {
  id: number;
  number: number;
  username: string;
  name: string;
  avatar: string;
  createdAt: string;
  /** HTML that Discourse made from the Markdown. Discourse sanitizes it. */
  cooked: string;
}

const LIKE = 2; // Discourse post action type for "like".

const avatarUrl = (template: string, size = 96) => {
  const url = template.replace('{size}', String(size));
  return url.startsWith('/') ? `${DISCOURSE_ORIGIN}${url}` : url;
};

/** The forum answered with an error status. */
class ForumHttpError extends Error {
  constructor(path: string, readonly status: number) {
    super(`${path}: HTTP ${status}`);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${DISCOURSE_BASE}${path}`, {
    credentials: 'include',
    ...init,
    headers: {Accept: 'application/json', 'X-Requested-With': 'XMLHttpRequest', ...init.headers},
  });
  if (!res.ok) throw new ForumHttpError(path, res.status);
  return res.status === 204 ? (undefined as T) : res.json();
}

let csrfToken: Promise<string> | null = null;
function csrf(): Promise<string> {
  csrfToken ??= request<{csrf: string}>('/session/csrf.json').then((r) => r.csrf);
  return csrfToken;
}

async function write<T>(method: 'POST' | 'PUT' | 'DELETE', path: string, body?: Record<string, unknown>): Promise<T> {
  return request<T>(path, {
    method,
    headers: {'Content-Type': 'application/json', 'X-CSRF-Token': await csrf()},
    body: body ? JSON.stringify(body) : undefined,
  });
}

// ---------------------------------------------------------------------------
// The reader
// ---------------------------------------------------------------------------

// The forum session is the site session. Every component that asks for the
// reader shares this one store, so the header avatar, the comment box and the
// notification buttons always agree. The store asks the forum once per page
// load, and again when the reader comes back to the tab, because the reader
// can log in or out in another tab.

interface CurrentUserJson {
  current_user?: {
    id: number;
    username: string;
    name?: string;
    avatar_template: string;
    admin?: boolean;
    moderator?: boolean;
    groups?: {id: number; name: string}[];
  };
}

/** How long a session check stays fresh before a returning tab checks again. */
const RECHECK_AFTER_MS = 60_000;

let reader: ForumUser | null | undefined = undefined;
let checkedAt = 0;
let checking: Promise<ForumUser | null> | null = null;
const listeners = new Set<() => void>();

function setReader(next: ForumUser | null): void {
  checkedAt = Date.now();
  if (next?.id !== reader?.id) {
    // Another reader, or none: the CSRF token and the per-reader topic state
    // (likes, notification levels) belong to the old session.
    csrfToken = null;
    topics.clear();
  }
  reader = next;
  listeners.forEach((listener) => listener());
}

/**
 * Asks the forum who the reader is, and updates every component that shows
 * the reader. Resolves to `null` when the reader is logged out.
 */
export function refreshForumUser(): Promise<ForumUser | null> {
  checking ??= request<CurrentUserJson>('/session/current.json')
    .then(({current_user: u}): ForumUser | null =>
      u
        ? {
            id: u.id,
            username: u.username,
            name: u.name || u.username,
            avatar: avatarUrl(u.avatar_template),
            admin: Boolean(u.admin),
            moderator: Boolean(u.moderator),
            groups: (u.groups ?? []).map(({id, name}) => ({id, name})),
          }
        : null,
    )
    // The forum answers 404 when nobody is logged in. Without an answer (no
    // network, or CORS on localhost) keep what we knew, or treat the reader
    // as logged out.
    .catch((error) => (error instanceof ForumHttpError ? null : (reader ?? null)))
    .then((user) => {
      checking = null;
      setReader(user);
      return user;
    });
  return checking;
}

function recheckWhenVisible(): void {
  if (document.visibilityState === 'visible' && Date.now() - checkedAt > RECHECK_AFTER_MS) {
    refreshForumUser();
  }
}

function subscribe(listener: () => void): () => void {
  if (listeners.size === 0) document.addEventListener('visibilitychange', recheckWhenVisible);
  listeners.add(listener);
  if (reader === undefined) refreshForumUser();
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) document.removeEventListener('visibilitychange', recheckWhenVisible);
  };
}

/**
 * The logged-in reader. `undefined` while loading (and during server
 * rendering), `null` when logged out.
 */
export function useForumUser(): ForumUser | null | undefined {
  // Start at `undefined` on every render before mount, so the first client
  // render matches the server render.
  const [user, setUser] = useState<ForumUser | null | undefined>(undefined);
  useEffect(() => {
    const update = () => setUser(reader);
    const unsubscribe = subscribe(update);
    update();
    return unsubscribe;
  }, []);
  return user;
}

/**
 * The names of the forum groups the reader is a member of. `undefined` while
 * loading, an empty list when logged out.
 *
 * Use this to show or hide parts of a page. It does not protect content: the
 * site is static, so everything on a page is in the files the browser loads.
 */
export function useForumGroups(): string[] | undefined {
  const user = useForumUser();
  if (user === undefined) return undefined;
  return user?.groups.map((group) => group.name) ?? [];
}

/** True when the reader is a member of at least one of the named groups. */
export function isInGroup(user: ForumUser | null | undefined, ...groupNames: string[]): boolean {
  return Boolean(user?.groups.some((group) => groupNames.includes(group.name)));
}

/** The OmniAuth provider that the forum uses to sign readers in. */
const SIGN_IN_PROVIDER = 'oidc';

/**
 * Sends the reader to the SailPoint sign-in page and back to this page. The
 * reader does not see the forum.
 *
 * The site API (backend/src/discourse-sso) runs the round trip, so it works
 * when the forum is on this origin and when it has its own domain. Builds
 * without the site API go to the forum directly. That works only when the
 * page and the forum share an origin.
 *
 * Takes no arguments, so it can be an event handler (`onClick={logIn}`).
 */
export function logIn(): void {
  const here = window.location.href;
  // The forum reads this cookie after sign-in when it shares the origin.
  document.cookie = `destination_url=${encodeURIComponent(here)}; path=/; SameSite=Lax`;
  window.location.assign(
    SITE_API
      ? `${SITE_API}sso/login?return_to=${encodeURIComponent(here)}`
      : `${DISCOURSE_BASE}/auth/${SIGN_IN_PROVIDER}?origin=${encodeURIComponent(here)}`,
  );
}

/**
 * Ends the forum session and shows every component the logged-out state. The
 * SailPoint sign-in session stays, so the next log in is quick.
 */
export async function logOut(): Promise<void> {
  if (!reader) return;
  await write('DELETE', `/session/${encodeURIComponent(reader.username)}`);
  setReader(null);
}

// ---------------------------------------------------------------------------
// Topics, likes and replies
// ---------------------------------------------------------------------------

interface PostJson {
  id: number;
  post_number: number;
  post_type: number;
  username: string;
  name?: string | null;
  avatar_template: string;
  created_at: string;
  cooked: string;
  user_title?: string | null;
  flair_url?: string | null;
  flair_name?: string | null;
  hidden?: boolean;
  actions_summary?: {id: number; count?: number; acted?: boolean}[];
}

interface TopicJson {
  details?: {notification_level?: number; created_by?: {username: string}};
  post_stream: {posts: PostJson[]; stream?: number[]};
}

// The like state and the notification level both come from the topic. Load it once.
const topics = new Map<number, Promise<TopicJson>>();
function loadTopic(topicId: number): Promise<TopicJson> {
  if (!topics.has(topicId)) topics.set(topicId, request<TopicJson>(`/t/${topicId}.json`));
  return topics.get(topicId)!;
}

/** Discourse post type for a normal post (not a whisper or a moderator action). */
const REGULAR_POST = 1;
/** Discourse returns at most this many posts per request. */
const POSTS_PER_REQUEST = 20;

/** Points the root-relative links and images in forum HTML at the forum. */
const absoluteHtml = (html: string) =>
  html.replace(/(\s(?:src|href|srcset)=")\/(?!\/)/g, `$1${DISCOURSE_ORIGIN}/`);

/** A comment as the forum has it now. */
export interface LiveComment {
  id: number;
  number: number;
  username: string;
  name: string;
  avatar: string;
  createdAt: string;
  /** HTML that Discourse made from the Markdown. Discourse sanitizes it. */
  cooked: string;
  likes: number;
  isAuthor: boolean;
  userTitle: string | null;
  flair: {url: string; name: string} | null;
}

/**
 * The comments of a topic as the forum has them now, oldest first. The page
 * has a snapshot from the build. This adds comments from after the build and
 * drops deleted ones. Shares the topic request with the like state.
 */
export async function liveComments(topicId: number): Promise<LiveComment[]> {
  const topic = await loadTopic(topicId);
  const posts = [...topic.post_stream.posts];
  const loaded = new Set(posts.map((p) => p.id));
  const missing = (topic.post_stream.stream ?? []).filter((id) => !loaded.has(id));
  for (let i = 0; i < missing.length; i += POSTS_PER_REQUEST) {
    const query = missing
      .slice(i, i + POSTS_PER_REQUEST)
      .map((id) => `post_ids[]=${id}`)
      .join('&');
    const more = await request<{post_stream: {posts: PostJson[]}}>(`/t/${topicId}/posts.json?${query}`);
    posts.push(...more.post_stream.posts);
  }
  const op = topic.details?.created_by?.username ?? posts.find((p) => p.post_number === 1)?.username;
  return posts
    .filter((p) => p.post_number > 1 && p.post_type === REGULAR_POST && !p.hidden)
    .sort((a, b) => a.post_number - b.post_number)
    .map((p) => ({
      id: p.id,
      number: p.post_number,
      username: p.username,
      name: p.name || p.username,
      avatar: avatarUrl(p.avatar_template),
      createdAt: p.created_at,
      cooked: absoluteHtml(p.cooked),
      likes: p.actions_summary?.find((a) => a.id === LIKE)?.count ?? 0,
      isAuthor: p.username === op,
      userTitle: p.user_title || null,
      flair: p.flair_url
        ? {url: p.flair_url.startsWith('/') ? `${DISCOURSE_ORIGIN}${p.flair_url}` : p.flair_url, name: p.flair_name || ''}
        : null,
    }));
}

/** Ids of the posts in a topic that the logged-in reader liked. */
export async function likedPostIds(topicId: number): Promise<Set<number>> {
  const topic = await loadTopic(topicId);
  return new Set(
    topic.post_stream.posts.filter((p) => p.actions_summary?.some((a) => a.id === LIKE && a.acted)).map((p) => p.id),
  );
}

export const likePost = (postId: number) => write('POST', '/post_actions.json', {id: postId, post_action_type_id: LIKE});

export const unlikePost = (postId: number) =>
  write('DELETE', `/post_actions/${postId}.json?post_action_type_id=${LIKE}`);

export async function createReply(topicId: number, raw: string, replyTo?: number): Promise<NewReply> {
  const p = await write<{
    id: number;
    post_number: number;
    username: string;
    name?: string;
    avatar_template: string;
    created_at: string;
    cooked: string;
  }>('POST', '/posts.json', {topic_id: topicId, raw, reply_to_post_number: replyTo});
  return {
    id: p.id,
    number: p.post_number,
    username: p.username,
    name: p.name || p.username,
    avatar: avatarUrl(p.avatar_template),
    createdAt: p.created_at,
    cooked: absoluteHtml(p.cooked),
  };
}

// ---------------------------------------------------------------------------
// Notifications
// ---------------------------------------------------------------------------

/** Discourse notification levels. */
export const NotificationLevel = {
  muted: 0,
  regular: 1,
  tracking: 2,
  watching: 3,
  watchingFirstPost: 4,
} as const;

export type NotificationLevelValue = (typeof NotificationLevel)[keyof typeof NotificationLevel];

/**
 * What the reader subscribes to. Discourse supports these three. It has no
 * way to follow one person.
 */
export type NotificationTarget =
  | {type: 'category'; id: number}
  | {type: 'tag'; name: string}
  | {type: 'topic'; id: number};

/** The reader's current level for the target. */
export async function getNotificationLevel(target: NotificationTarget): Promise<NotificationLevelValue> {
  switch (target.type) {
    case 'category': {
      const r = await request<{category: {notification_level?: number}}>(`/c/${target.id}/show.json`);
      return (r.category.notification_level ?? NotificationLevel.regular) as NotificationLevelValue;
    }
    case 'tag': {
      const r = await request<{tag_notification: {notification_level?: number}}>(
        `/tag/${encodeURIComponent(target.name)}/notifications.json`,
      );
      return (r.tag_notification.notification_level ?? NotificationLevel.regular) as NotificationLevelValue;
    }
    case 'topic': {
      const r = await loadTopic(target.id);
      return (r.details?.notification_level ?? NotificationLevel.regular) as NotificationLevelValue;
    }
  }
}

export async function setNotificationLevel(target: NotificationTarget, level: NotificationLevelValue): Promise<void> {
  switch (target.type) {
    case 'category':
      await write('POST', `/category/${target.id}/notifications`, {notification_level: level});
      return;
    case 'tag':
      await write('PUT', `/tag/${encodeURIComponent(target.name)}/notifications`, {
        tag_notification: {notification_level: level},
      });
      return;
    case 'topic':
      await write('POST', `/t/${target.id}/notifications`, {notification_level: level});
  }
}
