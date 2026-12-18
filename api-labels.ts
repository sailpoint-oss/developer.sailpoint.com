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
 * - `name`: the label as the site shows it. Spec values match this name
 *   without regard to case (for example, `saf` becomes `SAF`).
 * - `description`: what the label means, for reviewers of this file.
 */
export type ApiLabel = {
  name: string;
  description: string;
};

const apiLabels: ApiLabel[] = [
  {
    name: 'SAF',
    description: 'APIs that work with SailPoint Agentic Fabric agents.',
  },
];

export default apiLabels;
