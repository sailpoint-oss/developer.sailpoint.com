/**
 * Shape of the SaaS release notes. The discourse-content plugin reads each
 * note from the forum and splits it into changes (parse.ts). The pages render
 * these changes, not the forum tables.
 */
import type {BodyNode} from '../community/types';

/** The SaaS Release Notes category on the forum. */
export const RELEASE_NOTES_CATEGORY_ID = 182;
export const RELEASE_NOTES_CATEGORY_PATH = 'announcements/saas-release-notes/182';

/** The kind of a change: the section of the note that lists it. */
export type ChangeKind = 'feature' | 'enhancement' | 'fix' | 'other';

export const KIND_LABELS: Record<ChangeKind, {one: string; many: string}> = {
  feature: {one: 'New feature', many: 'New features'},
  enhancement: {one: 'Enhancement', many: 'Enhancements'},
  fix: {one: 'Fix', many: 'Fixes'},
  other: {one: 'Other', many: 'Other changes'},
};

/** The kinds in the order that the notes list them. */
export const KINDS: ChangeKind[] = ['feature', 'enhancement', 'fix', 'other'];

/** One product of a change. */
export interface ReleaseProduct {
  /** The full text, for example "SailPoint Human Fabric - Workflows". */
  name: string;
  /** The text before the first " - ", for example "SailPoint Human Fabric". */
  family: string;
  /** The text after the first " - ", for example "Workflows". Empty when there is none. */
  area: string;
}

/** One row of a release note table. */
export interface ReleaseChange {
  /** The anchor of the change on the note page, for example "fix-conetn-5809". */
  anchor: string;
  kind: ChangeKind;
  /**
   * The products in the product cell. Most changes have one. A cell with line
   * breaks, for example "Connectivity - Slack<br><br>SaaS Connectors - Slack SaaS",
   * gives one product for each line.
   */
  products: ReleaseProduct[];
  /** The issue ID of a fix, for example "CONETN-5809". */
  issue: string | null;
  /** The description cell. */
  body: BodyNode[];
}

/** One section of a note: "New features", "Enhancements" or "Fixes". */
export interface ReleaseSection {
  kind: ChangeKind;
  /** The heading id, for example "new-features". */
  id: string;
  title: string;
  changes: ReleaseChange[];
  /** Content of the section that is not a table, for example "No fixes are included in this release." */
  note: BodyNode[];
}

/** A release note, split into its parts. */
export interface ParsedRelease {
  /** The release date from the title, "2026-12-04". */
  date: string;
  /**
   * The paragraphs before the first section. A note without sections ("No new
   * features, enhancements, or fixes released this week.") has all its
   * content here.
   */
  intro: BodyNode[];
  sections: ReleaseSection[];
}

/** One release in the lists. The discourse-content plugin builds these. */
export interface ReleaseSummary {
  id: number;
  /** The route of the note page, for example /release-notes/saas/production-release-notes-december-4-2026. */
  path: string;
  title: string;
  /** The release date, "2026-12-04". */
  date: string;
  /** The forum topic. */
  url: string;
  counts: Record<ChangeKind, number>;
}

/** The page data of one release note. */
export interface ReleaseNoteData {
  id: number;
  title: string;
  /** The forum topic. */
  url: string;
  createdAt: string;
  release: ParsedRelease;
}

/** One change in the search index of the landing page. */
export interface IndexedChange extends ReleaseChange {
  /** The topic id of the release. */
  release: number;
}

/** "December 4, 2026", from "2026-12-04". The date does not depend on the time zone. */
export const formatReleaseDate = (date: string, month: 'long' | 'short' = 'long') =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', {
    month,
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
