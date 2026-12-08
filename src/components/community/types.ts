/**
 * Shared types for forum content. The blog (and later the video pages) store
 * Discourse topics as snapshots in this shape.
 */
import siteConfig from '@generated/docusaurus.config';

/** One element of a post body. Strings are text nodes. */
export type BodyNode =
  | string
  | {
      t: string;
      a?: Record<string, string | undefined>;
      c?: BodyNode[];
    };

/** One post of a topic: the article itself or one comment. */
export interface ForumPost {
  id: number;
  number: number;
  username: string;
  name: string;
  avatar: string;
  userTitle: string | null;
  isAuthor: boolean;
  staff: boolean;
  flair: {url: string; name: string} | null;
  createdAt: string;
  replyTo: string | null;
  likes: number;
  url: string;
  words: number;
  body: BodyNode[];
}

/** Where the forum was before it had its own domain. Old posts still link here. */
export const LEGACY_DISCOURSE_BASE = 'https://developer.sailpoint.com/discuss';

/**
 * Discourse stores the content. Readers do not visit it directly.
 *
 * The URL comes from the `DiscourseUrl` parameter in template.yaml. The deploy
 * workflow passes it to the build as DISCOURSE_URL (docusaurus.config.ts,
 * customFields). It has no trailing slash, for example
 * "https://developer.sailpoint.com/discuss" or "https://community.sailpoint.com".
 */
export const DISCOURSE_BASE: string = (
  (siteConfig.customFields?.DISCOURSE_URL as string | undefined) || LEGACY_DISCOURSE_BASE
).replace(/\/+$/, '');

/** The scheme and host of the forum, for URLs that Discourse gives as paths. */
export const DISCOURSE_ORIGIN = new URL(DISCOURSE_BASE).origin;

/**
 * The site API (template.yaml) with a trailing slash, or '' when the build has
 * none. Log in goes through its /sso routes.
 */
export const SITE_API: string = (siteConfig.customFields?.CMS_APP_API_ENDPOINT as string | undefined) || '';

/** "Jul 15" in the current year, "Jul 15, 2025" in other years. */
export const formatShortDate = (iso: string) => {
  const date = new Date(iso);
  const sameYear = date.getFullYear() === new Date().getFullYear();
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : {year: 'numeric'}),
  });
};
