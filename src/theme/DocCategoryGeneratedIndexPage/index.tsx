import React from 'react';
import DocCategoryGeneratedIndexPage from '@theme-original/DocCategoryGeneratedIndexPage';
import type DocCategoryGeneratedIndexPageType from '@theme/DocCategoryGeneratedIndexPage';
import type {WrapperProps} from '@docusaurus/types';
import apiLabels from '@site/api-labels';
import {
  isIscApiPath,
  useApiFilters,
} from '@site/src/components/ApiFilters/ApiFilterContext';

type Props = WrapperProps<typeof DocCategoryGeneratedIndexPageType>;

/**
 * Title for the ISC API index page from the API filter. If the filter has
 * exactly one label, and that label has a `pageTitle` in api-labels.ts, the
 * page uses that title. Otherwise the result is undefined.
 */
function useFilterPageTitle(permalink: string): string | undefined {
  const {state} = useApiFilters();
  if (!isIscApiPath(permalink) || state.labels.length !== 1) {
    return undefined;
  }
  const selected = state.labels[0].toLowerCase();
  return apiLabels.find((label) => label.name.toLowerCase() === selected)
    ?.pageTitle;
}

export default function DocCategoryGeneratedIndexPageWrapper(
  props: Props,
): JSX.Element {
  const {categoryGeneratedIndex} = props;
  const title = useFilterPageTitle(categoryGeneratedIndex.permalink);
  if (!title) {
    return <DocCategoryGeneratedIndexPage {...props} />;
  }
  return (
    <DocCategoryGeneratedIndexPage
      {...props}
      categoryGeneratedIndex={{...categoryGeneratedIndex, title}}
    />
  );
}
