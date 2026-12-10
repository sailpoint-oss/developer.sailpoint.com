#!/usr/bin/env node
/**
 * Pushes initialIndexSettings from crawler.js to the live Algolia index.
 *
 * The Crawler applies initialIndexSettings only when it creates an index, so
 * a change to those settings does nothing until you run this script.
 *
 * Usage:
 *   ALGOLIA_ADMIN_KEY=... node scripts/algolia/apply-settings.mjs           # show the changes
 *   ALGOLIA_ADMIN_KEY=... node scripts/algolia/apply-settings.mjs --apply   # save them
 *
 * ALGOLIA_APP_ID is optional. The default is the site's app ID.
 * The key needs the "settings" and "editSettings" ACLs.
 */
import {INDEX_PREFIX, loadCrawlerConfig} from './load-config.mjs';

const APP_ID = process.env.ALGOLIA_APP_ID || 'TB01H1DFAM';
const KEY = process.env.ALGOLIA_ADMIN_KEY;
const apply = process.argv.includes('--apply');

if (!KEY) {
  console.error('Set ALGOLIA_ADMIN_KEY to an Algolia key with the settings and editSettings ACLs.');
  process.exit(1);
}

const config = loadCrawlerConfig();
const headers = {
  'X-Algolia-Application-Id': APP_ID,
  'X-Algolia-API-Key': KEY,
  'Content-Type': 'application/json',
};

async function request(method, indexName, body) {
  const url = `https://${APP_ID}.algolia.net/1/indexes/${encodeURIComponent(indexName)}/settings`;
  const res = await fetch(url, {method, headers, body: body && JSON.stringify(body)});
  const text = await res.text();
  if (!res.ok) throw new Error(`${method} ${indexName} settings: HTTP ${res.status} ${text}`);
  return JSON.parse(text);
}

for (const [name, wanted] of Object.entries(config.initialIndexSettings)) {
  const indexName = `${config.indexPrefix ?? INDEX_PREFIX}${name}`;
  const current = await request('GET', indexName);
  const changed = Object.keys(wanted).filter(
    (key) => JSON.stringify(current[key]) !== JSON.stringify(wanted[key]),
  );

  console.log(`\n${indexName}: ${changed.length} setting(s) differ.`);
  for (const key of changed) {
    console.log(`\n  ${key}`);
    console.log(`    now:  ${JSON.stringify(current[key])}`);
    console.log(`    new:  ${JSON.stringify(wanted[key])}`);
  }

  if (apply && changed.length > 0) {
    const update = Object.fromEntries(changed.map((key) => [key, wanted[key]]));
    const result = await request('PUT', indexName, update);
    console.log(`\n  Saved. Algolia task ${result.taskID}.`);
  }
}

if (!apply) console.log('\nNothing saved. Run again with --apply to save these changes.');
