import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import type {LoadContext, Plugin} from '@docusaurus/types';
import apiLabels from './api-labels';

/**
 * Reads the `x-sailpoint-labels` OpenAPI extension of an operation.
 *
 * Each entry is one of these:
 *
 * - A string: a filter label that everybody sees.
 *
 *   ```yaml
 *   x-sailpoint-labels:
 *     - SAF
 *   ```
 *
 * - An object with `filter-name` and `user-group`: a filter label, and a
 *   Discourse group (or a list of groups). The site shows the operation only
 *   to readers who are members of one of the groups.
 *
 *   ```yaml
 *   x-sailpoint-labels:
 *     - filter-name: SAF
 *       user-group: saf-preview
 *   ```
 *
 * One entry with `user-group` restricts the whole operation, also if other
 * entries are plain strings. An operation with more than one group is visible
 * to the members of any of them. `filter-name` is optional: an entry with only `user-group` restricts
 * the operation and adds no label.
 *
 * Hiding by group is cosmetic. The site is static, so a restricted operation
 * is still in the spec files and the JavaScript that the browser loads.
 */

/** Path of the ISC spec, relative to the repository root. */
export const ISC_SPEC_PATH = 'static/api-specs/idn/sailpoint-api.yaml';

/** The labels and the Discourse groups of one operation. */
export type OperationLabels = {
  /** Allowed labels, with the spelling from api-labels.ts. */
  labels: string[];
  /** Discourse groups that can see the operation. Empty means everybody. */
  groups: string[];
};

const FILTER_NAME_KEY = 'filter-name';
const USER_GROUP_KEY = 'user-group';

// Labels that the site shows. The map key is the lower-case name.
const allowedLabelNames = new Map(
  apiLabels.map(({name}) => [name.toLowerCase(), name]),
);
const warnings = new Set<string>();

function warnOnce(message: string): void {
  if (warnings.has(message)) return;
  warnings.add(message);
  console.warn(`[api-labels] ${message}`);
}

function where(operationId?: string): string {
  return operationId ? ` (first seen on ${operationId})` : '';
}

function nonEmptyStrings(value: unknown): string[] {
  const values = Array.isArray(value) ? value : [value];
  return values
    .filter((v): v is string => typeof v === 'string')
    .map((v) => v.trim())
    .filter((v) => v !== '');
}

function addUnique(list: string[], value: string): void {
  if (!list.includes(value)) list.push(value);
}

/**
 * Reads `x-sailpoint-labels` from an operation. Drops a label that is not in
 * api-labels.ts and prints a warning. The groups of such an entry still apply,
 * so a typo in a label never makes a restricted operation public.
 */
export function readOperationLabels(operation: any): OperationLabels {
  const raw = operation?.['x-sailpoint-labels'];
  const operationId: string | undefined = operation?.operationId;
  const result: OperationLabels = {labels: [], groups: []};
  if (!Array.isArray(raw)) return result;

  for (const entry of raw) {
    let names: string[];
    if (typeof entry === 'string') {
      names = nonEmptyStrings(entry);
    } else if (entry && typeof entry === 'object') {
      names = nonEmptyStrings(entry[FILTER_NAME_KEY]);
      const groups = nonEmptyStrings(entry[USER_GROUP_KEY]);
      groups.forEach((group) => addUnique(result.groups, group));
      if (names.length === 0 && groups.length === 0) {
        warnOnce(
          `Ignored an x-sailpoint-labels entry without "${FILTER_NAME_KEY}" or "${USER_GROUP_KEY}"${where(operationId)}.`,
        );
      }
    } else {
      continue;
    }

    for (const name of names) {
      const label = allowedLabelNames.get(name.toLowerCase());
      if (label) {
        addUnique(result.labels, label);
      } else {
        warnOnce(
          `Ignored x-sailpoint-labels value "${name}"${where(operationId)}. To show it on the site, add it to api-labels.ts.`,
        );
      }
    }
  }
  return result;
}

const HTTP_METHODS = new Set([
  'get',
  'put',
  'post',
  'delete',
  'options',
  'head',
  'patch',
  'trace',
]);

/**
 * For each label that a restricted operation has, the Discourse groups of all
 * the restricted operations with that label. A reader outside these groups
 * does not see the filter links and the Postman collection of the label.
 */
export type LabelGroups = Record<string, string[]>;

export function collectLabelGroups(spec: any): LabelGroups {
  const result: LabelGroups = {};
  for (const pathItem of Object.values<any>(spec?.paths ?? {})) {
    for (const [method, operation] of Object.entries<any>(pathItem ?? {})) {
      if (!HTTP_METHODS.has(method)) continue;
      const {labels, groups} = readOperationLabels(operation);
      if (groups.length === 0) continue;
      for (const label of labels) {
        result[label] ??= [];
        groups.forEach((group) => addUnique(result[label], group));
      }
    }
  }
  return result;
}

/** Global data that the plugin below gives to the client. */
export type ApiLabelAccessData = {labelGroups: LabelGroups};

export const API_LABEL_ACCESS_PLUGIN = 'api-label-access';

/**
 * Makes the label groups of the ISC spec available in the browser as global
 * data, for pages without the API sidebar (the navbar, the Postman page).
 * Read it with `useLabelAccess` in src/components/ApiFilters/labelAccess.ts.
 */
export default function apiLabelAccessPlugin(
  context: LoadContext,
): Plugin<ApiLabelAccessData> {
  return {
    name: API_LABEL_ACCESS_PLUGIN,
    async loadContent() {
      const specFile = path.join(context.siteDir, ISC_SPEC_PATH);
      let text: string;
      try {
        text = await fs.promises.readFile(specFile, 'utf8');
      } catch {
        return {labelGroups: {}};
      }
      // The spec is large. Do not parse it when no operation has a group.
      if (!text.includes(USER_GROUP_KEY)) {
        return {labelGroups: {}};
      }
      return {labelGroups: collectLabelGroups(yaml.load(text))};
    },
    async contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
  };
}
