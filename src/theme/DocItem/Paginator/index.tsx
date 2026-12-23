import React, {type ReactNode} from 'react';
import {useDoc} from '@docusaurus/plugin-content-docs/client';
import DocPaginator from '@theme/DocPaginator';
import {usePageAccess} from '@site/src/components/ApiFilters/pageAccess';

// Same as the theme-classic DocItem/Paginator, but it leaves out a previous
// or next link to an ISC API page that the reader cannot see, because the
// link shows the title of the page.
export default function DocItemPaginator(): ReactNode {
  const {metadata} = useDoc();
  const access = usePageAccess();
  const allowed = <T extends {permalink: string}>(link: T | undefined) =>
    link && access(link.permalink) === 'allowed' ? link : undefined;
  return (
    <DocPaginator
      className="docusaurus-mt-lg"
      previous={allowed(metadata.previous)}
      next={allowed(metadata.next)}
    />
  );
}
