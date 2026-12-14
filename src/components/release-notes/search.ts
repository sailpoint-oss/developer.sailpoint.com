import {useEffect} from 'react';
import type {RefObject} from 'react';
import {textOf} from './parse';
import type {ReleaseChange} from './types';
import {KIND_LABELS} from './types';

/** The words of a search, lowercase. */
export const searchWords = (query: string): string[] =>
  query.trim().toLowerCase().split(/\s+/).filter(Boolean);

const haystacks = new WeakMap<ReleaseChange, string>();

/** The text that a search looks in: the products, the issue ID, the kind and the description. */
function haystack(change: ReleaseChange): string {
  let text = haystacks.get(change);
  if (text === undefined) {
    text = [
      ...change.products.map((p) => p.name),
      change.issue ?? '',
      KIND_LABELS[change.kind].one,
      ...change.body.map(textOf),
    ]
      .join(' ')
      .replace(/\s+/g, ' ')
      .toLowerCase();
    haystacks.set(change, text);
  }
  return text;
}

/**
 * True when every word is in the change or in `release`: the text of its
 * release, for example its versions (versionsText). So "ccg 1212 workday"
 * finds the Workday changes of the releases with CCG 1212.
 */
export const matchesWords = (change: ReleaseChange, words: string[], release = '') =>
  words.length === 0 || words.every((word) => haystack(change).includes(word) || release.includes(word));

/** The name of the highlight in releaseNotes.module.css (::highlight). */
const HIGHLIGHT = 'release-notes-match';
/** A search for a common word can match thousands of times. Mark only the first ones. */
const MAX_RANGES = 3000;

/**
 * Marks the search words in the text under `root`. It uses the CSS Custom
 * Highlight API, so the page HTML does not change and links and code in the
 * change descriptions keep working. Browsers without the API show no marks.
 *
 * `renderKey` must change when the shown results change.
 */
export function useSearchHighlight(root: RefObject<HTMLElement>, words: string[], renderKey: string): void {
  const wordKey = words.join(' ');
  useEffect(() => {
    const registry = (globalThis as unknown as {CSS?: {highlights?: Map<string, unknown>}}).CSS?.highlights;
    const HighlightClass = (globalThis as unknown as {Highlight?: new (...ranges: Range[]) => unknown}).Highlight;
    if (!registry || !HighlightClass) return undefined;
    const element = root.current;
    if (!element || words.length === 0) {
      registry.delete(HIGHLIGHT);
      return undefined;
    }
    const pattern = new RegExp(words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'), 'gi');
    const ranges: Range[] = [];
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node && ranges.length < MAX_RANGES; node = walker.nextNode()) {
      const text = node.nodeValue ?? '';
      pattern.lastIndex = 0;
      for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
        const range = document.createRange();
        range.setStart(node, match.index);
        range.setEnd(node, match.index + match[0].length);
        ranges.push(range);
      }
    }
    registry.set(HIGHLIGHT, new HighlightClass(...ranges));
    return () => {
      registry.delete(HIGHLIGHT);
    };
    // `words` is a new array on every render. `wordKey` names it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [root, wordKey, renderKey]);
}
