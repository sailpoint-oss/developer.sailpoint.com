import {useCallback} from 'react';
import {usePluginData} from '@docusaurus/useGlobalData';
import {canAccessGroups, useApiFilters} from './ApiFilterContext';

// Must match API_LABEL_ACCESS_PLUGIN and ApiLabelAccessData in
// api-label-access.ts. That file runs in Node, so this file does not import it.
const PLUGIN_NAME = 'api-label-access';
type LabelGroups = Record<string, string[]>;

/**
 * Returns a function that tells if the reader can use a filter label, for
 * pages without the API sidebar. A label is restricted if a restricted
 * endpoint in the spec has it (see api-label-access.ts). A reader outside its
 * groups must not see links to the label or its Postman collection.
 *
 * While the reader is unknown, a restricted label is not usable. Labels do
 * not depend on case.
 */
export function useLabelAccess(): (label: string) => boolean {
  const data = usePluginData(PLUGIN_NAME) as
    | {labelGroups?: LabelGroups}
    | undefined;
  const labelGroups = data?.labelGroups;
  const {readerGroups} = useApiFilters();
  return useCallback(
    (label: string) => {
      if (!labelGroups) {
        return true;
      }
      const lower = label.toLowerCase();
      const groups = Object.entries(labelGroups).find(
        ([name]) => name.toLowerCase() === lower,
      )?.[1];
      return canAccessGroups(groups, readerGroups);
    },
    [labelGroups, readerGroups],
  );
}
