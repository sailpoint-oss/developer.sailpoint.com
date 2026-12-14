/**
 * Splits a SaaS release note into its sections and changes.
 *
 * A note on the forum has this shape:
 *
 *   <p>intro</p>
 *   <h2>New features</h2>   table: Product | What's new
 *   <h2>Enhancements</h2>   table: Product | Feature enhancements
 *   <h2>Fixes</h2>          table: Product | Issue ID | Fixes
 *
 * A section without changes has a paragraph instead of a table, for example
 * "No fixes are included in this release." Each table row becomes one
 * change. The discourse-content plugin runs this file at build time. It has
 * no React and no site imports, so the plugin can load it.
 */
import type {BodyNode} from '../community/types';
import type {ChangeKind, ParsedRelease, ReleaseChange, ReleaseProduct, ReleaseSection, ReleaseVersions} from './types';

type ElementNode = Exclude<BodyNode, string>;

const isElement = (node: BodyNode | undefined): node is ElementNode => typeof node === 'object' && node !== null;

export const textOf = (node: BodyNode): string =>
  typeof node === 'string' ? node : (node.c ?? []).map(textOf).join('');

const clean = (text: string) => text.replace(/\s+/g, ' ').trim();

const MONTHS = [
  'january', 'february', 'march', 'april', 'may', 'june',
  'july', 'august', 'september', 'october', 'november', 'december',
];

/** "Production release notes — December 4, 2026" gives "2026-12-04". */
export function dateFromTitle(title: string): string | null {
  const match = title.match(/([A-Za-z]+)\.?\s+(\d{1,2}),?\s+(\d{4})/);
  if (!match) return null;
  const month = MONTHS.findIndex((m) => m.startsWith(match[1].toLowerCase()) && match[1].length >= 3);
  if (month < 0) return null;
  return `${match[3]}-${String(month + 1).padStart(2, '0')}-${match[2].padStart(2, '0')}`;
}

/** The kind of a section, from its heading. */
export function kindOf(heading: string): ChangeKind {
  const text = heading.toLowerCase();
  if (/new feature/.test(text)) return 'feature';
  if (/enhancement/.test(text)) return 'enhancement';
  if (/fix/.test(text)) return 'fix';
  return 'other';
}

/** A dash with a space beside it. A dash inside a word ("Non-Employee") is not one. */
const SEPARATOR = /\s[-–—]|[-–—]\s/;

/**
 * Splits a product at the first dash with a space beside it:
 * "Connectivity - Delinea Secret Server (Cloud) - Secrets Manager" gives
 * "Connectivity" and "Delinea Secret Server (Cloud) - Secrets Manager".
 * A dash inside a word ("Atlassian Suite-Cloud") does not split.
 */
/**
 * Products that the notes name in more than one way. The key is the other
 * name, the value is the name that the site uses for both.
 */
const PRODUCT_ALIASES: Record<string, string> = {
  'SailPoint CIEM': 'SailPoint Cloud Infrastructure Entitlement Management (CIEM)',
};

export function splitProduct(name: string): ReleaseProduct {
  const match = name.match(/^(.+?)(?:\s+[-–—]\s*|\s*[-–—]\s+)(.+)$/);
  if (!match) {
    const family = PRODUCT_ALIASES[name] ?? name;
    return {name: family, family, area: ''};
  }
  const family = PRODUCT_ALIASES[match[1].trim()] ?? match[1].trim();
  // Some notes end the product with a stray comma: "CIEM - Access Intelligence Center (AIC),".
  const area = match[2].trim().replace(/[\s,;]+$/, '');
  return {name: `${family} - ${area}`, family, area};
}

/**
 * The products of a product cell. Each line is one product. A line that ends
 * in a dash, or a line that starts with one, continues the line before
 * ("Identity Security Cloud -<br>Harbor Pilot"). A line without a dash can list products with commas.
 */
export function productsOf(cell: BodyNode[]): ReleaseProduct[] {
  const lines: string[] = [''];
  const walk = (node: BodyNode) => {
    if (typeof node === 'string') lines[lines.length - 1] += node;
    else if (node.t === 'br' || node.t === 'p' || node.t === 'li' || node.t === 'div') {
      lines.push('');
      (node.c ?? []).forEach(walk);
      lines.push('');
    } else (node.c ?? []).forEach(walk);
  };
  cell.forEach(walk);
  const joined: string[] = [];
  for (const line of lines.map(clean).filter(Boolean)) {
    const last = joined[joined.length - 1];
    if (last && (/[-–—]$/.test(last) || /^[-–—]/.test(line))) joined[joined.length - 1] = `${last} ${line}`;
    else joined.push(line);
  }
  const names = joined.flatMap((line) =>
    SEPARATOR.test(line) ? [line] : line.split(/\s*,\s*/).filter(Boolean),
  );
  const seen = new Set<string>();
  return names.map(splitProduct).filter((p) => !seen.has(p.name) && seen.add(p.name));
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Every node with the tag, in document order. Does not look inside a match. */
function findAll(node: BodyNode, tag: string, out: ElementNode[] = []): ElementNode[] {
  if (!isElement(node)) return out;
  if (node.t === tag) out.push(node);
  else for (const child of node.c ?? []) findAll(child, tag, out);
  return out;
}

const cellsOf = (row: ElementNode) => (row.c ?? []).filter(isElement).filter((c) => c.t === 'td' || c.t === 'th');

/** Removes white space text at the start and end of a cell. */
function trimBody(nodes: BodyNode[]): BodyNode[] {
  const out = [...nodes];
  while (out.length && typeof out[0] === 'string' && out[0].trim() === '') out.shift();
  while (out.length && typeof out[out.length - 1] === 'string' && (out[out.length - 1] as string).trim() === '') out.pop();
  return out;
}

interface Row {
  products: ReleaseProduct[];
  issue: string | null;
  body: BodyNode[];
}

/** The rows of one table. A cell with rowspan fills the rows below it too. */
function tableRows(table: ElementNode): Row[] {
  const rows = findAll(table, 'tr');
  const headerRow = rows.find((row) => cellsOf(row).some((c) => c.t === 'th'));
  const headers = headerRow ? cellsOf(headerRow).map((c) => clean(textOf(c)).toLowerCase()) : [];
  const bodyRows = rows.filter((row) => row !== headerRow);
  const width = Math.max(headers.length, ...bodyRows.map((row) => cellsOf(row).length));
  if (width < 2) return [];

  let productCol = headers.findIndex((h) => h.includes('product'));
  if (productCol < 0) productCol = 0;
  const issueCol = headers.findIndex((h) => h.includes('issue'));
  // The description is the last column with a header name. Some tables have
  // an extra column with an empty header ("Product | What's new | ").
  const named = headers.map((h, i) => (h && i !== productCol && i !== issueCol ? i : -1)).filter((i) => i >= 0);
  const descriptionCol = named.length ? named[named.length - 1] : width - 1;

  const carried: ({cell: ElementNode; left: number} | null)[] = Array(width).fill(null);
  const out: Row[] = [];
  for (const row of bodyRows) {
    const cells = cellsOf(row);
    const full: (ElementNode | undefined)[] = [];
    for (let col = 0; col < width; col++) {
      const carry = carried[col];
      if (carry && carry.left > 0) {
        full.push(carry.cell);
        carry.left--;
        continue;
      }
      const cell = cells.shift();
      full.push(cell);
      const span = Number(cell?.a?.rowspan ?? 1);
      carried[col] = cell && span > 1 ? {cell, left: span - 1} : null;
    }
    const products = productsOf(full[productCol]?.c ?? []);
    // Text in a column without a name after the description belongs to it,
    // so that no text is lost.
    const extra = full
      .slice(descriptionCol + 1)
      .map((cell) => trimBody(cell?.c ?? []))
      .filter((nodes) => nodes.some((n) => clean(textOf(n)) !== '' || (isElement(n) && n.t !== 'br')));
    const body = trimBody([
      ...(full[descriptionCol]?.c ?? []),
      ...extra.flatMap((nodes): BodyNode[] => [{t: 'br'}, {t: 'br'}, ...nodes]),
    ]);
    if (products.length === 0 && body.every((n) => clean(textOf(n)) === '')) continue;
    const issue = issueCol >= 0 && full[issueCol] ? clean(textOf(full[issueCol]!)) || null : null;
    out.push({products, issue, body});
  }
  return out;
}

/** "You can also subscribe to ensure you never miss a release." "subscribe" is a link. */
const SUBSCRIBE_LEAD = /\s*You can also\s*$/;
const SUBSCRIBE_TAIL = /^\s*to ensure you never miss a release\.?/;
const SUBSCRIBE_SENTENCE = /\s*You can also subscribe to ensure you never miss a release\.?/g;

/**
 * Removes the sentence that tells readers to subscribe from the paragraphs
 * of the intro. The page has its own Subscribe button, and the link in the
 * sentence goes to a forum guide. A paragraph that holds only the sentence
 * goes away.
 */
function withoutSubscribeSentence(nodes: BodyNode[]): BodyNode[] {
  return nodes.flatMap((node): BodyNode[] => {
    if (!isElement(node) || node.t !== 'p' || !node.c) return [node];
    const c = [...node.c];
    for (let i = 1; i < c.length - 1; i++) {
      const before = c[i - 1];
      const after = c[i + 1];
      if (
        typeof before === 'string' &&
        typeof after === 'string' &&
        isElement(c[i]) &&
        clean(textOf(c[i])).toLowerCase() === 'subscribe' &&
        SUBSCRIBE_LEAD.test(before) &&
        SUBSCRIBE_TAIL.test(after)
      ) {
        c.splice(i - 1, 3, before.replace(SUBSCRIBE_LEAD, ''), after.replace(SUBSCRIBE_TAIL, ''));
      }
    }
    const kept = c
      .map((child) => (typeof child === 'string' ? child.replace(SUBSCRIBE_SENTENCE, '') : child))
      .filter((child) => child !== '');
    if (kept.every((child) => clean(textOf(child)) === '' && !(isElement(child) && child.t !== 'br'))) return [];
    return [{...node, c: kept}];
  });
}

/** "2026.12.10 - Version 2.41". The build, then the VA software version. */
const VERSION_LINE = /(\d{4}\.\d{1,2}\.\d{1,2})\s*[-–—]\s*Version\s+(\d+(?:\.\d+)*)/i;
/** ", CCG 1354" or " charon 3076": one component after the version. */
const COMPONENT = /^\s*,?\s*([A-Za-z][\w-]*)\s+(\d{3,})\b/;

/**
 * The software versions of a VA note, from the line under the "SailPoint
 * Software" heading of the intro: "2026.12.10 - Version 2.41, CCG 1354,
 * charon 3076". Null when the intro has no such line (SaaS notes). The
 * components end at the first text that is not a name and a number, for
 * example " - Upgraded dependencies" in "Version 1.0 CCG 1032 - Upgraded…".
 */
export function versionsOf(intro: BodyNode[]): ReleaseVersions | null {
  const text = clean(intro.map(textOf).join(' '));
  const match = text.match(VERSION_LINE);
  if (!match) return null;
  let rest = text.slice((match.index ?? 0) + match[0].length);
  const components: {name: string; version: string}[] = [];
  for (let part = rest.match(COMPONENT); part; part = rest.match(COMPONENT)) {
    components.push({name: part[1], version: part[2]});
    rest = rest.slice(part[0].length);
  }
  const ccg = components.find((c) => c.name.toUpperCase() === 'CCG');
  return {
    build: match[1],
    va: match[2],
    ccg: ccg?.version ?? null,
    components: components.filter((c) => c !== ccg),
  };
}

/**
 * Splits a note body into sections. A note without a known section heading
 * keeps all its content in `intro`, and the page shows it as it is.
 */
export function parseReleaseNote(title: string, createdAt: string, body: BodyNode[]): ParsedRelease {
  const intro: BodyNode[] = [];
  const sections: ReleaseSection[] = [];
  let sectionLevel = 0;
  const anchors = new Set<string>();

  for (const node of body) {
    const level = isElement(node) && /^h[1-6]$/.test(node.t) ? Number(node.t[1]) : 0;
    const heading = level ? clean(textOf(node)) : '';
    // A new section starts at a known heading, or at a heading of the same
    // level as the first section. A smaller heading inside a section stays in it.
    if (level && (kindOf(heading) !== 'other' || level <= sectionLevel)) {
      sectionLevel ||= level;
      sections.push({
        kind: kindOf(heading),
        id: (isElement(node) && node.a?.id) || slug(heading),
        title: heading,
        changes: [],
        note: [],
      });
      continue;
    }
    const section = sections[sections.length - 1];
    if (!section) {
      intro.push(node);
      continue;
    }
    const tables = findAll(node, 'table');
    if (tables.length === 0) {
      if (clean(textOf(node)) !== '' || (isElement(node) && node.t !== 'br')) section.note.push(node);
      continue;
    }
    for (const row of tables.flatMap(tableRows)) {
      const base = `${section.kind}-${row.issue ? slug(row.issue) : section.changes.length + 1}`;
      let anchor = base;
      for (let n = 2; anchors.has(anchor); n++) anchor = `${base}-${n}`;
      anchors.add(anchor);
      const change: ReleaseChange = {
        anchor,
        kind: section.kind,
        products: row.products,
        issue: row.issue,
        body: row.body,
      };
      section.changes.push(change);
    }
  }

  if (!sections.some((s) => s.kind !== 'other')) {
    return {
      date: dateFromTitle(title) ?? createdAt.slice(0, 10),
      versions: versionsOf(body),
      intro: withoutSubscribeSentence(body),
      sections: [],
    };
  }
  return {
    date: dateFromTitle(title) ?? createdAt.slice(0, 10),
    versions: versionsOf(intro),
    intro: withoutSubscribeSentence(intro),
    sections,
  };
}
