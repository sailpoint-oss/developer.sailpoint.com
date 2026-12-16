# Community components

These components show forum content on developer.sailpoint.com pages. Discourse stores the content, but readers stay on our pages. The blog at `/blog`, the video library at `/videos` and the release notes at `/release-notes/saas` and `/release-notes/virtual-appliance` use them.

## Components

| Component | What it does |
| --- | --- |
| `CommunityTheme` | Applies the colors (light and dark mode) and the font. Put it around the page, because every other component needs it. |
| `Comments` | Shows the comments on a forum topic, with likes, replies, the comment box and a notification button. |
| `NotificationButton` | A bell button. Readers use it to get notifications for a category, a tag or one topic. |
| `RichText` | Shows the body of a forum post from a snapshot (`BodyNode[]`). |
| `useToast` | Shows a short status message. |

## Example

```tsx
import CommunityTheme from '@site/src/components/community/CommunityTheme';
import Comments from '@site/src/components/community/Comments';
import NotificationButton from '@site/src/components/community/NotificationButton';
import RichText from '@site/src/components/community/RichText';

export default function VideoPage({topic}) {
  return (
    <CommunityTheme>
      <NotificationButton
        target={{type: 'category', id: 127}} // Video Library
        label="Subscribe"
        description="New videos"
      />
      <RichText body={topic.posts[0].body} />
      <Comments topicId={topic.id} comments={topic.posts.slice(1)} />
    </CommunityTheme>
  );
}
```

## Notifications

`NotificationButton` takes a `target`:

- `{type: 'category', id}`: new posts in a category, for example the Community Blog (`125`) or the Video Library (`127`).
- `{type: 'tag', name}`: new posts with a product tag. Use only product tags (see below).
- `{type: 'topic', id}`: new comments on one post or video. `Comments` shows this button for you. To hide it, pass `notifications={false}`.

Discourse stores the reader's choice and sends the notifications by email and on the forum. Discourse cannot notify readers about one author. For that, the blog gives an RSS feed for each author.

The default menu options are in `FEED_OPTIONS` (categories and tags) and `TOPIC_OPTIONS` (topics). To use other options, pass `options`.

For a category or a tag, pass `noun` (for example `{one: 'video', many: 'videos'}`) to get words for that kind of item. The button then says "Subscribe to new videos", or "Subscribe to IdentityIQ videos" for the tag `identityiq-video`. `feedWords` builds these words. A `label`, `description` or `options` prop replaces its part of them.

### Product tags

A product tag is a forum tag whose name ends in `-blog` or `-video`, for example `identityiq-blog`. Readers can subscribe only to the categories and to product tags. Other tags, such as `workflows`, are also on forum posts, so a reader who subscribes to one gets every forum post with that tag.

The blog and video landing pages show the product tags as a row of filters above the search, with a Subscribe button for the chosen product. Cards and article pages show product tags in a stronger color. `src/components/shared/productTags.ts` finds them and makes their names: `sailpoint-identity-security-blog` shows as "SailPoint Identity Security".

To add a product, create the forum tags. The site needs no code change. If a word in the name needs a special spelling, such as an acronym, add it to `SPELLING` in `productTags.ts`.

## Release notes

The site has two release notes feeds. Each feed shows the topics of one forum category:

| Feed | Pages | Forum category |
| --- | --- | --- |
| SaaS | `/release-notes/saas` | SaaS Release Notes (`182`) |
| VA | `/release-notes/virtual-appliance` | VA Release Notes (`222`) |

`RELEASE_FEEDS` in `src/components/release-notes/types.ts` holds the route, the category and the page text of each feed. Both feeds use the same pages and the same parser. The pinned topic of each category is not a release note, so the site leaves it out, as it leaves out the pinned topic of every category.

To add a feed:

1. Add an entry to `RELEASE_FEEDS`.
2. Add a line for the feed to `LOAD_CHANGES` in `release-notes/ReleaseNotesLandingPage.tsx`.
3. Add a link to `navbar.ts`.

The build splits each note into changes: one change for each row of the "New features", "Enhancements" and "Fixes" tables (`src/components/release-notes/parse.ts`). Each change has its kind, its products, its issue ID and its description. Readers can search the changes of every release and filter them by kind, product, product area and year. Each change has its own link, for example `/release-notes/saas/<slug>#fix-conetn-5809`.

Each VA note names its software versions under "SailPoint Software", for example `2026.12.10 - Version 2.41, CCG 1354`. The parser reads them into `versions` (`versionsOf` in `parse.ts`). The pages show them as chips ("VA 2.41", "CCG 1354"), and the search matches them. A search for `ccg 1212` shows every release with CCG 1212, and `ccg 1212 entra` shows only the Entra changes of those releases. SaaS notes have no versions line, so their `versions` is `null`.

Release notes do not take comments. The Subscribe button (`release-notes/SubscribeButton.tsx`) offers only "New release notes" and "Off". The release notes have no RSS feed.

Readers must log in to see the release notes (`release-notes/LoginGate.tsx`). A logged-out reader sees a "Log in" button. After the login, the reader returns to the same page.

The gate does not protect the notes. The notes are public on the forum. The page data is also in the files that the browser loads. The gate keeps the notes out of search engines:

- The static HTML of the pages has no notes.
- Each page has a `noindex, nofollow` robots meta tag.
- The sitemap leaves out `/release-notes/**` (`docusaurus.config.ts`).

If the forum changes the table layout of the notes, the parser can fail to find the changes. A note without known section headings shows its forum content as it is.

## Links

Links in forum content point at forum URLs. A page section can change them with `CommunityLinksContext`. For example, the blog links a forum post to its blog page and a member to their author page:

```tsx
<CommunityLinksContext.Provider value={{resolveHref, profileHref}}>…</CommunityLinksContext.Provider>
```

`src/components/shared/links.ts` (`blogLinks`) contains the rules for the blog.

## Forum API

`forum.ts` calls the Discourse API: the reader, likes, replies and notification levels. `Comments` shows the comments from the build at once. Then it loads the topic from the forum (`liveComments`). It adds new comments, removes deleted ones and updates the like counts. If the page and the forum are not on the same origin, the forum blocks the calls (CORS). On localhost, the calls fail, and the components show the logged-out state.

## Log in and the site session

The forum session is the site session. There is no separate login for developer.sailpoint.com.

- `logIn()` sends the reader to the SailPoint sign-in page and back to the same page. The reader does not see the forum. The site API runs this round trip with DiscourseConnect (`/sso/login`, `backend/src/discourse-sso`).
- `logOut()` ends the forum session. The SailPoint sign-in session stays, so the next log in is quick.
- `useForumUser()` gives the reader. The value is `undefined` during loading and `null` for a logged-out reader. All components share one store, so they always show the same reader.
- The reader can log in or out in another tab. After the tab is hidden for more than a minute, the store checks the session again on return.
- `refreshForumUser()` checks the session now.

`UserMenu` is the account menu at the far right of the site header (`src/theme/Navbar/Content/index.js`). It shows "Log in", or the reader's avatar with a menu.

## Forum address

One value sets the forum address for the whole site: `DISCOURSE_URL` in `.github/workflows/infra-deploy.yml`. The workflow gives it to the log in Lambda (`DiscourseUrl` in `template.yaml`) and to the site build. The code reads it as `DISCOURSE_BASE` (`types.ts`). Old post links to `developer.sailpoint.com/discuss` still go to blog pages.

## Groups

`useForumUser()` includes `groups`, `admin` and `moderator`. `groups` holds the forum groups of the reader. To show or hide part of a page, use this pattern:

```tsx
import {isInGroup, useForumUser} from '@site/src/components/community/forum';

const user = useForumUser();
{isInGroup(user, 'ambassadors', 'sailpoint-employees') && <AmbassadorTools />}
```

`useForumGroups()` gives only the group names. Hiding content this way does not protect it. The site is static, so the browser loads everything on the page. To protect content, a server must check the session.
