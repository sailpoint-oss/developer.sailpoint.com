/**
 * Keeps the package-lock.json files of this public repository on the public
 * npm registry.
 *
 *
 *   npm run lockfile:normalize   Rewrite Artifactory URLs to registry.npmjs.org.
 *   npm run lockfile:verify      Fail when a lockfile has a non-public URL (CI).
 *
 * Add file paths to check other lockfiles. Default: every lockfile in the repo.
 * Based on "Public NPM Project Setup" (SailPoint Confluence, IPS space).
 */
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_LOCKFILES = ['package-lock.json', 'backend/package-lock.json', 'scripts/package-lock.json'];
const PUBLIC_REGISTRY = 'https://registry.npmjs.org/';
/** Any SailPoint Artifactory npm repository, for example sp-npm-dev or sp-fieldops-npm-dev. */
const ARTIFACTORY = /https:\/\/sailpoint\.jfrog\.io\/artifactory\/api\/npm\/[^/"]+\//g;

const verify = process.argv.includes('--verify');
const args = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const lockfiles = (args.length ? args : DEFAULT_LOCKFILES)
  .map((file) => path.resolve(ROOT, file))
  .filter((file) => fs.existsSync(file));

/** Packages whose `resolved` URL is not on the public registry. */
function nonPublic(lockfile) {
  return Object.entries(lockfile.packages ?? {})
    .filter(([name, info]) => name !== '' && info.resolved && !info.resolved.startsWith(PUBLIC_REGISTRY))
    // Packages from git or a local path have no registry URL. Only registry tarballs matter.
    .filter(([, info]) => /^https?:\/\//.test(info.resolved))
    .map(([name, info]) => ({name, resolved: info.resolved}));
}

let failed = false;
for (const file of lockfiles) {
  const relative = path.relative(ROOT, file);
  const content = fs.readFileSync(file, 'utf8');

  if (verify) {
    const issues = nonPublic(JSON.parse(content));
    for (const {name, resolved} of issues) console.error(`${relative}: ${name} resolves to ${resolved}`);
    if (issues.length) failed = true;
    else console.log(`${relative}: every package resolves to ${PUBLIC_REGISTRY}`);
    continue;
  }

  const fixed = content.replace(ARTIFACTORY, PUBLIC_REGISTRY);
  if (fixed === content) {
    console.log(`${relative}: already uses ${PUBLIC_REGISTRY}`);
  } else {
    fs.writeFileSync(file, fixed);
    console.log(`${relative}: rewrote ${content.match(ARTIFACTORY).length} Artifactory URLs to ${PUBLIC_REGISTRY}`);
  }
}

if (failed) {
  console.error('\nRun "npm run lockfile:normalize", then commit the lockfile.');
  process.exit(1);
}
