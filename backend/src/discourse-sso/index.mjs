/**
 * Log in for developer.sailpoint.com, through the forum (Discourse).
 *
 * The forum session is the site session: the site calls the forum API with
 * the forum session cookie (src/components/community/forum.ts). This function
 * only runs the round trip to the SailPoint sign-in page and back to the page
 * the reader was on.
 *
 *   GET /sso/login?return_to=<page URL>
 *   GET /sso/callback?sso=...&sig=...   (Discourse sends the reader here)
 *
 * Environment (template.yaml):
 *   DISCOURSE_URL             The forum, for example
 *                             https://developer.sailpoint.com/discuss or
 *                             https://community.sailpoint.com. No trailing slash.
 *   DISCOURSE_CONNECT_SECRET  The DiscourseConnect provider secret. Empty means
 *                             direct mode (see below).
 *   SITE_ORIGINS              Comma-separated origins that a reader can return
 *                             to. The first one is the default.
 *   LOCAL_TEST_HOST           Optional. A host name for local testing
 *                             (scripts/test-auth-local.sh). A reader can also
 *                             return to https://<this host> on any port. Set
 *                             only on PR stacks.
 *
 * Two modes:
 *
 * - DiscourseConnect (secret set). The function sends the reader to the forum's
 *   /session/sso_provider with a signed request. The forum signs the reader in
 *   (SailPoint sign-in), sets its session cookie and sends the reader to
 *   /sso/callback with a signed answer. The function checks the answer and
 *   sends the reader back to the page. This works for a forum on any
 *   sailpoint.com host.
 *
 * - Direct (no secret). The function sends the reader to the forum's sign-in
 *   start (/auth/oidc) with the page as `origin`. The forum honors `origin`
 *   only on its own host, so this mode works only while the forum is at
 *   developer.sailpoint.com/discuss.
 */
import {createHmac, randomBytes, timingSafeEqual} from 'node:crypto';

/** The OmniAuth provider that the forum uses to sign readers in. */
const SIGN_IN_PROVIDER = 'oidc';
/** How long a reader has to finish signing in. */
const NONCE_TTL_SECONDS = 10 * 60;
/** Ties a login to the browser that started it. */
const STATE_COOKIE = 'discourse_sso_state';
/**
 * The page of the newest login in this browser. Discourse can replay an older
 * login: after sign-in it leaves an `authentication_data` cookie that points
 * at the sign-in request, and only a forum page clears it. The next time the
 * reader sees a forum page (its log in page, after a log out), the forum sends
 * that old request again, so its answer carries the old page.
 */
const RETURN_COOKIE = 'discourse_sso_return';

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

export function readConfig(env = process.env) {
  const discourseUrl = (env.DISCOURSE_URL || '').trim().replace(/\/+$/, '');
  if (!discourseUrl) throw new Error('DISCOURSE_URL is not set');
  new URL(discourseUrl); // Throws for a value that is not a URL.
  const siteOrigins = (env.SITE_ORIGINS || 'https://developer.sailpoint.com')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);
  if (siteOrigins.length === 0) throw new Error('SITE_ORIGINS is empty');
  const localTestHost = (env.LOCAL_TEST_HOST || '').trim().toLowerCase();
  return {discourseUrl, secret: env.DISCOURSE_CONNECT_SECRET || '', siteOrigins, localTestHost};
}

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const b64url = (data) => Buffer.from(data).toString('base64url');
const hmacHex = (key, data) => createHmac('sha256', key).update(data).digest('hex');
const nonceKey = (secret) => createHmac('sha256', secret).update('discourse-sso-nonce').digest();

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
}

/**
 * The page to send the reader back to. Only pages on SITE_ORIGINS (and, on a
 * PR stack, https pages on LOCAL_TEST_HOST) are allowed, so the login cannot
 * send a reader to another site.
 */
export function safeReturnTo(raw, siteOrigins, localTestHost = '') {
  const fallback = `${siteOrigins[0]}/`;
  if (!raw) return fallback;
  try {
    const url = new URL(raw);
    if (siteOrigins.includes(url.origin)) return url.href;
    if (localTestHost && url.protocol === 'https:' && url.hostname === localTestHost) return url.href;
    return fallback;
  } catch {
    return fallback;
  }
}

/**
 * A nonce that carries the return page. It is signed, so the callback can
 * trust the return page without storing anything. `state` is also set as a
 * cookie, so the callback can tell when the login finished in another browser.
 */
export function makeNonce(secret, returnTo, now = Date.now()) {
  const state = randomBytes(16).toString('base64url');
  const body = b64url(JSON.stringify({r: returnTo, e: Math.floor(now / 1000) + NONCE_TTL_SECONDS, s: state}));
  const mac = createHmac('sha256', nonceKey(secret)).update(body).digest('base64url');
  return {nonce: `${body}.${mac}`, state};
}

/**
 * The return page and state of a nonce, or null when its signature is wrong.
 * `expired` is true when the reader took longer than NONCE_TTL_SECONDS.
 */
export function readNonce(secret, nonce, now = Date.now()) {
  const [body, mac, extra] = String(nonce || '').split('.');
  if (!body || !mac || extra !== undefined) return null;
  const expected = createHmac('sha256', nonceKey(secret)).update(body).digest('base64url');
  if (!safeEqual(mac, expected)) return null;
  try {
    const {r, e, s} = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (typeof r !== 'string' || typeof s !== 'string' || typeof e !== 'number') return null;
    return {returnTo: r, state: s, expired: e < Math.floor(now / 1000)};
  } catch {
    return null;
  }
}

/** The DiscourseConnect request: base64 payload and its hex HMAC-SHA256. */
export function signPayload(secret, params) {
  const sso = Buffer.from(new URLSearchParams(params).toString()).toString('base64');
  return {sso, sig: hmacHex(secret, sso)};
}

/** The fields of a DiscourseConnect answer, or null when the signature is wrong. */
export function verifyPayload(secret, sso, sig) {
  if (!sso || !sig || !safeEqual(hmacHex(secret, sso), String(sig).toLowerCase())) return null;
  return Object.fromEntries(new URLSearchParams(Buffer.from(sso, 'base64').toString('utf8')));
}

function cookieValue(event, name) {
  const cookies = event.cookies ?? (event.headers?.cookie ? event.headers.cookie.split(';') : []);
  for (const cookie of cookies) {
    const [key, ...rest] = cookie.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return undefined;
}

/** The public URL of /sso/callback on this API, from the request. */
function callbackUrl(event) {
  const {domainName, stage} = event.requestContext ?? {};
  const stagePath = stage && stage !== '$default' ? `/${stage}` : '';
  return `https://${domainName}${stagePath}/sso/callback`;
}

const redirect = (location, cookies = []) => ({
  statusCode: 302,
  headers: {Location: location, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer'},
  cookies,
});

const apiCookie = (name, value, maxAge) =>
  `${name}=${value}; Max-Age=${maxAge}; Path=/; Secure; HttpOnly; SameSite=Lax`;
const stateCookie = (value, maxAge) => apiCookie(STATE_COOKIE, value, maxAge);
const returnCookie = (page, maxAge) => apiCookie(RETURN_COOKIE, page ? b64url(page) : '', maxAge);

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

export function login(event, config) {
  const returnTo = safeReturnTo(event.queryStringParameters?.return_to, config.siteOrigins, config.localTestHost);

  if (!config.secret) {
    return redirect(`${config.discourseUrl}/auth/${SIGN_IN_PROVIDER}?origin=${encodeURIComponent(returnTo)}`);
  }

  const {nonce, state} = makeNonce(config.secret, returnTo);
  const {sso, sig} = signPayload(config.secret, {nonce, return_sso_url: callbackUrl(event)});
  const query = new URLSearchParams({sso, sig}).toString();
  return redirect(`${config.discourseUrl}/session/sso_provider?${query}`, [
    stateCookie(state, NONCE_TTL_SECONDS),
    returnCookie(returnTo, NONCE_TTL_SECONDS),
  ]);
}

export function callback(event, config) {
  const home = `${config.siteOrigins[0]}/`;
  const clear = [stateCookie('', 0), returnCookie('', 0)];
  if (!config.secret) return redirect(home, clear);

  const {sso, sig} = event.queryStringParameters ?? {};
  const answer = verifyPayload(config.secret, sso, sig);
  if (!answer) {
    console.warn('discourse-sso: the answer has a wrong signature');
    return redirect(home, clear);
  }
  const nonce = readNonce(config.secret, answer.nonce);
  if (!nonce) {
    console.warn('discourse-sso: the nonce has a wrong signature');
    return redirect(home, clear);
  }
  // A slow sign-in, a replayed older login (see RETURN_COOKIE) or a login from
  // another browser still goes back to a page. The callback creates no session
  // (the forum already set its cookie), and every return page passes
  // safeReturnTo, so the worst case is a redirect to one of our own pages.
  if (nonce.expired) console.warn('discourse-sso: the sign-in took longer than the nonce allows');
  let returnTo = nonce.returnTo;
  const state = cookieValue(event, STATE_COOKIE);
  if (!state || !safeEqual(state, nonce.state)) {
    const newest = cookieValue(event, RETURN_COOKIE);
    console.warn(`discourse-sso: the answer is for another login; returning to the ${newest ? 'newest' : 'answer'} page`);
    if (newest) returnTo = Buffer.from(newest, 'base64url').toString('utf8');
  }
  // The page asks the forum who the reader is (/session/current.json), so
  // nothing else is passed on.
  return redirect(safeReturnTo(returnTo, config.siteOrigins, config.localTestHost), clear);
}

export const handler = async (event) => {
  let config;
  try {
    config = readConfig();
  } catch (error) {
    console.error('discourse-sso: configuration error:', error.message);
    return {statusCode: 500, headers: {'Content-Type': 'text/plain'}, body: 'Log in is not configured.'};
  }
  switch (event.routeKey) {
    case 'GET /sso/login':
      return login(event, config);
    case 'GET /sso/callback':
      return callback(event, config);
    default:
      return {statusCode: 404, headers: {'Content-Type': 'text/plain'}, body: 'Not found'};
  }
};
