/**
 * Shape of the release notes. The discourse-content plugin reads each note
 * from the forum and splits it into changes (parse.ts). The pages render
 * these changes, not the forum tables.
 */
import type {BodyNode} from '../community/types';

/** A release notes feed: one forum category and its pages on the site. */
export type ReleaseFeedKey = 'saas' | 'va';

export interface ReleaseFeed {
  key: ReleaseFeedKey;
  /** The route of the landing page. Each note is at `<path>/<slug>`. */
  path: string;
  /** The forum category. Its topics have this id. */
  categoryId: number;
  /** The category in forum URLs, for example announcements/saas-release-notes/182. */
  categoryPath: string;
  /** The page title, for example "SaaS Release Notes". */
  title: string;
  /** The feed in a sentence, for example "SaaS release notes". */
  name: string;
  /** The heading of the landing page. */
  heading: string;
  /** The text under the heading of the landing page. */
  lead: string;
  /** The meta description of the landing page. */
  description: string;
  /** The meta description of a note page. `{date}` is the release date. */
  noteDescription: string;
  /** The placeholder of the search box on the landing page. */
  searchPlaceholder: string;
  /**
   * The products in the Product dropdown of the landing page, as the notes
   * name them. Changes of other products stay in the notes and the search,
   * but the dropdown does not list them. Leave it out to list every product.
   * Another name of a product (PRODUCT_ALIASES in parse.ts) counts as the
   * product.
   */
  products?: string[];
}

/**
 * Every release notes feed. The discourse-content plugin reads the category
 * of each feed and creates its pages. To add a feed, add an entry here, a
 * changes loader in ReleaseNotesLandingPage.tsx (LOAD_CHANGES) and a link in
 * navbar.ts.
 */
export const RELEASE_FEEDS: Record<ReleaseFeedKey, ReleaseFeed> = {
  saas: {
    key: 'saas',
    path: '/release-notes/saas',
    categoryId: 182,
    categoryPath: 'announcements/saas-release-notes/182',
    title: 'SaaS Release Notes',
    name: 'SaaS release notes',
    heading: 'What is new in SailPoint Identity Security',
    lead: 'Every new feature, enhancement and fix that SailPoint released to production. Search all releases by product, issue ID or keyword.',
    description:
      'New features, enhancements and fixes in every SailPoint SaaS production release. Search by product, issue ID or keyword.',
    noteDescription: 'New features, enhancements and fixes in the SailPoint SaaS release of {date}.',
    searchPlaceholder: 'Search by product, issue ID or keyword, for example Workday or CONETN-5809',
    products: [
      'Identity Security Cloud',
      'SaaS Connectors',
      'Connectivity',
      'Integrations',
      'Access Risk Management',
      'Agent Identity Security',
      'Cloud Access Management',
      'Data Access Security',
      'File Access Manager',
      'Machine Identity Security',
      'Non-Employee Risk Management',
      'Platform',
      'SaaS Management',
      'SailPoint Accelerated Application Management',
      'SailPoint Agentic Fabric',
      'SailPoint Cloud Infrastructure Entitlement Management (CIEM)',
      'SailPoint Human Fabric',
      'SailPoint Identity Risk',
    ],
  },
  va: {
    key: 'va',
    path: '/release-notes/virtual-appliance',
    categoryId: 222,
    categoryPath: 'announcements/va-release-notes/222',
    title: 'VA Release Notes',
    name: 'VA release notes',
    heading: 'What is new in the SailPoint Virtual Appliance',
    lead: 'Every new feature, enhancement and fix in the Virtual Appliance software and its connectors. SailPoint applies these updates automatically. Search all releases by connector, issue ID or keyword.',
    description:
      'New features, enhancements and fixes in every SailPoint Virtual Appliance release. Search by connector, issue ID or keyword.',
    noteDescription: 'New features, enhancements and fixes in the SailPoint Virtual Appliance release of {date}.',
    searchPlaceholder: 'Search by connector, issue ID, CCG version or keyword, for example Entra ID or CCG 1354',
  },
};

export const RELEASE_FEED_LIST: ReleaseFeed[] = Object.values(RELEASE_FEEDS);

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
/**
 * The software versions of a VA release, from the "SailPoint Software" line
 * of the note: "2026.12.10 - Version 2.41, CCG 1354, charon 3076".
 */
export interface ReleaseVersions {
  /** The build, "2026.12.10". */
  build: string;
  /** The Virtual Appliance software version, "2.41". */
  va: string;
  /** The Cloud Connector Gateway (CCG) version, "1354". Null when the note names none. */
  ccg: string | null;
  /** The other components that the note names, for example charon 3076. */
  components: {name: string; version: string}[];
}

export interface ParsedRelease {
  /** The release date from the title, "2026-12-04". */
  date: string;
  /** The software versions. Null when the note has no versions line (SaaS notes). */
  versions: ReleaseVersions | null;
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
  versions: ReleaseVersions | null;
}

/**
 * The words that a search for a version matches: "va 2.41 version 2.41 ccg
 * 1354 build 2026.12.10 charon 3076". Empty when the release has no versions.
 */
export function versionsText(versions: ReleaseVersions | null): string {
  if (!versions) return '';
  return [
    `va ${versions.va} version ${versions.va}`,
    versions.ccg ? `ccg ${versions.ccg}` : '',
    `build ${versions.build}`,
    ...versions.components.map((c) => `${c.name} ${c.version}`),
  ]
    .join(' ')
    .toLowerCase();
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
