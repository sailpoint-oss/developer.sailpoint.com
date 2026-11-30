// Run with: npm run test:sso (from backend/). Uses the Node test runner, so it
// needs no installed packages. jest skips this folder (package.json).
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHmac} from 'node:crypto';
import {
  callback,
  handler,
  login,
  makeNonce,
  readConfig,
  readNonce,
  safeReturnTo,
  signPayload,
  verifyPayload,
} from '../../../src/discourse-sso/index.mjs';

const SECRET = 'test-secret-0123456789';
const SITE = ['https://developer.sailpoint.com'];
const PAGE = 'https://developer.sailpoint.com/blog/some-post';

const event = (routeKey, query = {}, cookies = []) => ({
  routeKey,
  queryStringParameters: query,
  cookies,
  requestContext: {domainName: 'abc123.execute-api.us-east-1.amazonaws.com', stage: 'Prod'},
});

const configFor = (discourseUrl, secret = SECRET, localTestHost = '') => ({discourseUrl, secret, siteOrigins: SITE, localTestHost});

/** What Discourse does: read the request, sign an answer for the reader. */
function forumAnswers(loginResponse, user = {external_id: '42', username: 'pat'}) {
  const url = new URL(loginResponse.headers.Location);
  const request = verifyPayload(SECRET, url.searchParams.get('sso'), url.searchParams.get('sig'));
  assert.ok(request, 'the request signature is valid');
  const answer = signPayload(SECRET, {nonce: request.nonce, ...user});
  const state = loginResponse.cookies[0].split(';')[0];
  return {request, answer, state};
}

test('readConfig strips the trailing slash and defaults the site origin', () => {
  const config = readConfig({DISCOURSE_URL: 'https://community.sailpoint.com/'});
  assert.equal(config.discourseUrl, 'https://community.sailpoint.com');
  assert.deepEqual(config.siteOrigins, ['https://developer.sailpoint.com']);
  assert.equal(config.secret, '');
  assert.throws(() => readConfig({}), /DISCOURSE_URL/);
});

test('safeReturnTo allows only site origins', () => {
  assert.equal(safeReturnTo(PAGE, SITE), PAGE);
  assert.equal(safeReturnTo('https://evil.example/x', SITE), 'https://developer.sailpoint.com/');
  assert.equal(safeReturnTo('https://developer.sailpoint.com.evil.example/', SITE), 'https://developer.sailpoint.com/');
  assert.equal(safeReturnTo('javascript:alert(1)', SITE), 'https://developer.sailpoint.com/');
  assert.equal(safeReturnTo(undefined, SITE), 'https://developer.sailpoint.com/');
});

test('safeReturnTo allows the local test host on any https port, and only when set', () => {
  const local = 'https://local.developer.sailpoint.com:4202/blog';
  assert.equal(safeReturnTo(local, SITE, 'local.developer.sailpoint.com'), local);
  assert.equal(safeReturnTo(local, SITE), 'https://developer.sailpoint.com/');
  assert.equal(
    safeReturnTo('http://local.developer.sailpoint.com:4202/blog', SITE, 'local.developer.sailpoint.com'),
    'https://developer.sailpoint.com/',
  );
  assert.equal(
    safeReturnTo('https://evil.local.developer.sailpoint.com/', SITE, 'local.developer.sailpoint.com'),
    'https://developer.sailpoint.com/',
  );
});

test('a nonce round-trips, and rejects tampering and age', () => {
  const now = Date.now();
  const {nonce, state} = makeNonce(SECRET, PAGE, now);
  assert.deepEqual(readNonce(SECRET, nonce, now), {returnTo: PAGE, state});
  assert.equal(readNonce('other-secret-0123456789', nonce, now), null);
  assert.equal(readNonce(SECRET, nonce.replace(/^./, (c) => (c === 'a' ? 'b' : 'a')), now), null);
  assert.equal(readNonce(SECRET, nonce, now + 11 * 60 * 1000), null);
  assert.equal(readNonce(SECRET, 'garbage', now), null);
});

test('payload signatures match the DiscourseConnect format', () => {
  const {sso, sig} = signPayload(SECRET, {nonce: 'n', return_sso_url: 'https://x/cb'});
  assert.equal(sig, createHmac('sha256', SECRET).update(sso).digest('hex'));
  assert.equal(Buffer.from(sso, 'base64').toString(), 'nonce=n&return_sso_url=https%3A%2F%2Fx%2Fcb');
  assert.deepEqual(verifyPayload(SECRET, sso, sig), {nonce: 'n', return_sso_url: 'https://x/cb'});
  const wrongSig = sig.slice(0, -1) + (sig.endsWith('0') ? '1' : '0');
  assert.equal(verifyPayload(SECRET, sso, wrongSig), null);
});

for (const forum of ['https://developer.sailpoint.com/discuss', 'https://community.sailpoint.com']) {
  test(`DiscourseConnect round trip with the forum at ${forum}`, () => {
    const config = configFor(forum);
    const start = login(event('GET /sso/login', {return_to: PAGE}), config);
    assert.equal(start.statusCode, 302);
    assert.ok(start.headers.Location.startsWith(`${forum}/session/sso_provider?sso=`));
    assert.match(start.cookies[0], /HttpOnly/);

    const {request, answer, state} = forumAnswers(start);
    assert.equal(request.return_sso_url, 'https://abc123.execute-api.us-east-1.amazonaws.com/Prod/sso/callback');

    const done = callback(event('GET /sso/callback', answer, [state]), config);
    assert.equal(done.statusCode, 302);
    assert.equal(done.headers.Location, PAGE);
    assert.match(done.cookies[0], /Max-Age=0/);
  });
}

test('a PR stack returns the reader to the local test page', () => {
  const config = configFor('https://developer.sailpoint.com/discuss', SECRET, 'local.developer.sailpoint.com');
  const page = 'https://local.developer.sailpoint.com:4202/blog';
  const start = login(event('GET /sso/login', {return_to: page}), config);
  const {answer, state} = forumAnswers(start);
  assert.equal(callback(event('GET /sso/callback', answer, [state]), config).headers.Location, page);
});

test('the callback refuses a forged answer, a missing state cookie and a foreign state', () => {
  const config = configFor('https://community.sailpoint.com');
  const start = login(event('GET /sso/login', {return_to: PAGE}), config);
  const {answer, state} = forumAnswers(start);
  const home = 'https://developer.sailpoint.com/';

  const forged = signPayload('wrong-secret-0123456789', {nonce: 'x'});
  assert.equal(callback(event('GET /sso/callback', forged, [state]), config).headers.Location, home);
  assert.equal(callback(event('GET /sso/callback', answer, []), config).headers.Location, home);
  assert.equal(
    callback(event('GET /sso/callback', answer, ['discourse_sso_state=someone-else']), config).headers.Location,
    home,
  );
});

test('direct mode (no secret) sends the reader to the forum sign-in with the page as origin', () => {
  const start = login(event('GET /sso/login', {return_to: PAGE}), configFor('https://developer.sailpoint.com/discuss', ''));
  assert.equal(
    start.headers.Location,
    `https://developer.sailpoint.com/discuss/auth/oidc?origin=${encodeURIComponent(PAGE)}`,
  );
  assert.deepEqual(start.cookies, []);
});

test('the handler routes by route key and reports missing configuration', async () => {
  process.env.DISCOURSE_URL = 'https://community.sailpoint.com';
  process.env.DISCOURSE_CONNECT_SECRET = SECRET;
  assert.equal((await handler(event('GET /sso/login', {return_to: PAGE}))).statusCode, 302);
  assert.equal((await handler(event('GET /other'))).statusCode, 404);
  delete process.env.DISCOURSE_URL;
  assert.equal((await handler(event('GET /sso/login'))).statusCode, 500);
  delete process.env.DISCOURSE_CONNECT_SECRET;
});
