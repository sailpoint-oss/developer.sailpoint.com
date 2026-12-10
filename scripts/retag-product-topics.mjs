/**
 * Moves the Community Blog and Video Library topics from the general product
 * tags to the product tags of the site (src/components/shared/productTags.ts):
 *
 *   Community Blog (125):  identityiq  ->  identityiq-blog
 *   Video Library (127):   identityiq  ->  identityiq-video
 *
 * The same rule applies to every product in PRODUCTS. Topics in other
 * categories keep their tags.
 *
 * Usage (Node 18 or later):
 *
 *   export DISCOURSE_API_KEY=...          # an admin API key
 *   export DISCOURSE_API_USERNAME=system  # optional, the default is "system"
 *   export DISCOURSE_URL=...              # optional, the default is the live forum
 *
 *   node scripts/retag-product-topics.mjs            # dry run: lists the changes
 *   node scripts/retag-product-topics.mjs --apply    # makes the changes
 *   node scripts/retag-product-topics.mjs --undo retag-log-<time>.json
 *
 * --apply writes a log file with the old and the new tags of every changed
 * topic. --undo puts the old tags back from that log.
 *
 * Create the new tags before --apply. The script stops if one is missing.
 */
import fs from 'node:fs';

const PRODUCTS = ['sailpoint-identity-security', 'identityiq', 'nerm'];
const CATEGORIES = [
  {path: 'content/community-blog/125', suffix: 'blog'},
  {path: 'content/video-library/127', suffix: 'video'},
];

const BASE = (process.env.DISCOURSE_URL || 'https://developer.sailpoint.com/discuss').replace(/\/+$/, '');
const API_KEY = process.env.DISCOURSE_API_KEY;
const API_USERNAME = process.env.DISCOURSE_API_USERNAME || 'system';
/** The time between two changes. Admin API keys allow 60 requests a minute. */
const WRITE_INTERVAL_MS = 1100;
const MAX_RETRIES = 6;

const args = process.argv.slice(2);
const apply = args.includes('--apply');
const undoIndex = args.indexOf('--undo');
const undoFile = undoIndex >= 0 ? args[undoIndex + 1] : null;

if (!API_KEY) {
  console.error('Set DISCOURSE_API_KEY to an admin API key.');
  process.exit(1);
}
if (undoIndex >= 0 && !undoFile) {
  console.error('Give the log file: --undo retag-log-<time>.json');
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** One API request. After HTTP 429, it waits for the time that Discourse asks for and tries again. */
async function api(method, path, body) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(`${BASE}${path}`, {
      method,
      headers: {
        'Api-Key': API_KEY,
        'Api-Username': API_USERNAME,
        Accept: 'application/json',
        ...(body ? {'Content-Type': 'application/json'} : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (res.status === 429 && attempt < MAX_RETRIES) {
      const data = await res.json().catch(() => ({}));
      const wait = Number(res.headers.get('retry-after') ?? data?.extras?.wait_seconds ?? 10);
      console.log(`  Rate limit. Waiting ${wait} seconds.`);
      await sleep(wait * 1000 + 500);
      continue;
    }
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`${method} ${path}: HTTP ${res.status} ${await res.text()}`);
    return res.json();
  }
}

const tagName = (tag) => (typeof tag === 'string' ? tag : tag.name);

/** Every topic in a category and its subcategories. An admin key also sees closed and unlisted topics. */
async function listTopics(categoryPath) {
  const topics = [];
  for (let page = 0; ; page++) {
    const data = await api('GET', `/c/${categoryPath}/l/latest.json?page=${page}`);
    const list = data?.topic_list?.topics ?? [];
    topics.push(...list);
    if (list.length === 0 || !data.topic_list.more_topics_url) return topics;
  }
}

/** The new tags of a topic: each product tag gets the category suffix. */
function retag(tags, suffix) {
  const next = tags.map((tag) => (PRODUCTS.includes(tag) ? `${tag}-${suffix}` : tag));
  return [...new Set(next)];
}

async function setTags(topicId, tags) {
  // Discourse removes every tag when the list is empty, but only with [""].
  await api('PUT', `/t/-/${topicId}.json`, {tags: tags.length ? tags : ['']});
}

async function undo(file) {
  const log = JSON.parse(fs.readFileSync(file, 'utf8'));
  console.log(`Putting back the old tags of ${log.changes.length} topics on ${log.forum}.`);
  for (const change of log.changes) {
    await setTags(change.id, change.before);
    console.log(`  ${change.id} ${change.title}: ${change.before.join(', ')}`);
    await sleep(WRITE_INTERVAL_MS);
  }
  console.log('Done.');
}

async function main() {
  if (undoFile) return undo(undoFile);

  console.log(`Forum: ${BASE}`);
  console.log(apply ? 'Mode: apply\n' : 'Mode: dry run. Add --apply to make the changes.\n');

  // The new tags must exist, so that they are in the tag groups and the category rules.
  const newTags = CATEGORIES.flatMap(({suffix}) => PRODUCTS.map((product) => `${product}-${suffix}`));
  const missing = [];
  for (const tag of newTags) {
    const info = await api('GET', `/tag/${encodeURIComponent(tag)}/info.json`);
    if (!info) missing.push(tag);
    else console.log(`Tag ${tag}: exists (tag groups: ${(info.tag_info?.tag_group_names ?? []).join(', ') || 'none'})`);
  }
  for (const tag of missing) console.log(`Tag ${tag}: MISSING`);
  console.log('');

  const changes = [];
  for (const {path, suffix} of CATEGORIES) {
    const topics = await listTopics(path);
    let count = 0;
    for (const topic of topics) {
      const before = (topic.tags ?? []).map(tagName);
      const after = retag(before, suffix);
      if (after.join(',') === before.join(',')) continue;
      changes.push({id: topic.id, title: topic.title, category: path, before, after});
      count++;
    }
    console.log(`${path}: ${topics.length} topics, ${count} to change`);
  }
  console.log('');
  for (const c of changes) console.log(`  ${c.id} ${c.title}\n    ${c.before.join(', ')}  ->  ${c.after.join(', ')}`);
  console.log(`\n${changes.length} topics to change.`);

  if (!apply || changes.length === 0) return;
  if (missing.length) {
    console.error(`\nCreate these tags first, then run again: ${missing.join(', ')}`);
    process.exit(1);
  }

  const logFile = `retag-log-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
  const log = {forum: BASE, changes: []};
  for (const change of changes) {
    await setTags(change.id, change.after);
    // Write the log after every change, so that --undo works after a failure.
    log.changes.push(change);
    fs.writeFileSync(logFile, JSON.stringify(log, null, 2));
    console.log(`  Changed ${change.id} ${change.title}`);
    await sleep(WRITE_INTERVAL_MS);
  }
  console.log(`\nDone. The log is ${logFile}. To undo: node scripts/retag-product-topics.mjs --undo ${logFile}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
