/**
 * Allowed values for the `x-sailpoint-labels` OpenAPI extension.
 *
 * Only the labels in this list show on the site, in the "Filter APIs" panel
 * and as pills in the API sidebar. The doc generator drops any other label
 * that it finds in the specs and prints a warning.
 *
 * To allow a new label, add it here in a pull request. Then run
 * `npm run rebuild-docs`.
 *
 * To show the endpoints of a label only to the members of a Discourse group,
 * write the label as an object in the spec. See api-label-access.ts.
 *
 * ```yaml
 * x-sailpoint-labels:
 *   - filter-name: SAF
 *     user-group: saf-preview
 * ```
 *
 * - `name`: the label as the site shows it. Spec values match this name
 *   without regard to case (for example, `saf` becomes `SAF`).
 * - `description`: what the label means, for reviewers of this file.
 * - `pageTitle` (optional): the title of the /docs/api page when this label
 *   is the only label in the filter.
 */
export type ApiLabel = {
  name: string;
  description: string;
  pageTitle?: string;
};

const apiLabels: ApiLabel[] = [
  {
    name: 'SAF',
    description: 'APIs that work with SailPoint Agentic Fabric agents.',
    pageTitle: 'SailPoint Agentic Fabric APIs',
  },
];

export default apiLabels;
