/**
 * Reads crawler.js and returns the object that it gives to `new Crawler()`.
 * crawler.js is written for the Algolia Crawler editor, so it is not a
 * module. This runs it with a stand-in Crawler class that keeps the config.
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));

export function loadCrawlerConfig(file = path.join(here, 'crawler.js')) {
  let config = null;
  class Crawler {
    constructor(value) {
      config = value;
    }
  }
  new Function('Crawler', fs.readFileSync(file, 'utf8'))(Crawler);
  if (!config) throw new Error(`${file} did not call new Crawler().`);
  return config;
}

export const INDEX_PREFIX = 'crawler_';
