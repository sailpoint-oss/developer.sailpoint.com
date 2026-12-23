import React, {type ComponentProps, type ReactNode, useMemo} from 'react';
import ApiItem from '@theme-original/ApiItem';
import Heading from '@theme/Heading';
import {
  usePageAccess,
  type PageAccess,
} from '@site/src/components/ApiFilters/pageAccess';
import {logIn, useForumUser} from '@site/src/components/community/forum';

type Props = ComponentProps<typeof ApiItem>;

const NOTICE_DESCRIPTION =
  'This API is available only to members of selected SailPoint Developer Community groups.';

function AccessNotice({
  title,
  checking,
}: {
  title: string;
  checking: boolean;
}): ReactNode {
  const user = useForumUser();
  let message: ReactNode;
  if (checking || user === undefined) {
    message = <p>Checking your access to this API.</p>;
  } else if (user === null) {
    message = (
      <>
        <p>{NOTICE_DESCRIPTION} Log in to see it.</p>
        <button
          type="button"
          className="button button--primary"
          onClick={logIn}>
          Log in
        </button>
      </>
    );
  } else {
    message = (
      <p>
        {NOTICE_DESCRIPTION} Your account, {user.username}, is not a member of
        these groups.
      </p>
    );
  }
  return (
    <>
      <Heading as="h1">{title}</Heading>
      <div className="alert alert--info" role="status">
        {message}
      </div>
    </>
  );
}

/**
 * The page content to use when the reader cannot see the API: the notice,
 * with the metadata of the page. Without `api` in the front matter, the
 * original ApiItem renders it as a plain doc, with no API explorer.
 */
function useNoticeContent(content: Props['content'], access: PageAccess) {
  return useMemo(() => {
    if (access === 'allowed') {
      return content;
    }
    const {metadata, frontMatter} = content;
    const Notice = () => (
      <AccessNotice title={metadata.title} checking={access === 'checking'} />
    );
    return Object.assign(Notice, {
      ...content,
      frontMatter: {...frontMatter, api: undefined, schema: undefined},
      metadata: {...metadata, description: NOTICE_DESCRIPTION},
      toc: [],
    });
  }, [content, access]);
}

/**
 * Same as the original ApiItem, but a reader outside the Discourse groups of
 * a restricted endpoint (`user-group` in `x-sailpoint-labels`) sees a notice
 * instead of the page. This is cosmetic: the page content is still in the
 * JavaScript that the browser loads.
 */
export default function ApiItemWrapper(props: Props): ReactNode {
  const access = usePageAccess()(props.content.metadata.permalink);
  const content = useNoticeContent(props.content, access);
  return <ApiItem {...props} content={content} />;
}
