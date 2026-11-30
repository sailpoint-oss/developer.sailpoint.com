#!/usr/bin/env bash
#
# Test site log in on your own machine, against a deployed site API (usually a
# PR stack), with the real forum.
#
# The forum session cookie reaches only pages on sailpoint.com over https, so
# this script runs the site at https://local.developer.sailpoint.com:<port>.
# It opens a separate Chrome profile with CORS checks off, so the forum does
# not need to allow this origin. Use that Chrome window only for this test.
#
# Usage:
#   scripts/test-auth-local.sh --preview https://d1234abcd.cloudfront.net
#   scripts/test-auth-local.sh --api https://abc123.execute-api.us-east-1.amazonaws.com/Prod/
#   scripts/test-auth-local.sh --pr 1234          (needs the AWS CLI and credentials)
#
# Options:
#   --preview URL   Find the site API from a PR preview (the CloudFront URL in the PR comment).
#   --api URL       Use this site API.
#   --pr NUMBER     Find the site API of stack developer-sailpoint-site-NUMBER.
#   --forum URL     The forum. Default: $DISCOURSE_URL or https://developer.sailpoint.com/discuss.
#   --full          Run the full site (npm start, port 4200). Default: the minified site, port 4202.
#   --check         Run the checks only. Do not start the site.
#   --no-browser    Do not open Chrome.
#   -h, --help      Show this help.
#
# With no API option, the site still runs. You can test the session (log in on
# the forum tab first), but the Log in button does not work.

set -euo pipefail

HOST=local.developer.sailpoint.com
ROOT=$(cd "$(dirname "$0")/.." && pwd)
STATE="$ROOT/.local-auth"
PROFILE="${TMPDIR:-/tmp}/devsite-auth-test-chrome"
PORT=4202
NPM_SCRIPT=start-minified
API=""
PREVIEW=""
PR=""
CHECK_ONLY=0
OPEN_BROWSER=1
FORUM="${DISCOURSE_URL:-https://developer.sailpoint.com/discuss}"

usage() { sed -n '2,/^$/p' "$0" | sed -n '/^#/s/^# \{0,1\}//p'; }

while [[ $# -gt 0 ]]; do
  case "$1" in
    --preview) PREVIEW="${2:?--preview needs a URL}"; shift 2 ;;
    --api) API="${2:?--api needs a URL}"; shift 2 ;;
    --pr) PR="${2:?--pr needs a number}"; shift 2 ;;
    --forum) FORUM="${2:?--forum needs a URL}"; shift 2 ;;
    --full) PORT=4200; NPM_SCRIPT=start; shift ;;
    --check) CHECK_ONLY=1; shift ;;
    --no-browser) OPEN_BROWSER=0; shift ;;
    -h | --help) usage; exit 0 ;;
    *) echo "Unknown option: $1" >&2; usage; exit 2 ;;
  esac
done

FORUM="${FORUM%/}"
LOCAL_ORIGIN="https://$HOST:$PORT"
LOCAL_PAGE="$LOCAL_ORIGIN/blog"

if [[ -t 1 ]]; then
  BOLD=$'\e[1m' GREEN=$'\e[32m' YELLOW=$'\e[33m' RED=$'\e[31m' RESET=$'\e[0m'
else
  BOLD="" GREEN="" YELLOW="" RED="" RESET=""
fi
step() { printf '\n%s== %s%s\n' "$BOLD" "$*" "$RESET"; }
ok() { printf '  %sOK%s    %s\n' "$GREEN" "$RESET" "$*"; }
warn() { printf '  %sWARN%s  %s\n' "$YELLOW" "$RESET" "$*"; WARNINGS=$((WARNINGS + 1)); }
fail() { printf '  %sFAIL%s  %s\n' "$RED" "$RESET" "$*"; exit 1; }
WARNINGS=0

for tool in node npm curl openssl; do
  command -v "$tool" >/dev/null || fail "$tool is not installed."
done

# ---------------------------------------------------------------------------
step "Host name"
# ---------------------------------------------------------------------------
resolve() { node -e "require('dns').lookup(process.argv[1], {family: 4}, (e, a) => process.stdout.write(e ? '' : a))" "$HOST"; }

if [[ "$(resolve)" != "127.0.0.1" ]]; then
  echo "  $HOST must point to this machine. This needs a line in /etc/hosts:"
  echo "    127.0.0.1  $HOST"
  read -r -p "  Add it now with sudo? [y/N] " answer
  if [[ "$answer" =~ ^[Yy]$ ]]; then
    sudo sh -c "printf '\n127.0.0.1  %s\n' '$HOST' >> /etc/hosts"
    if [[ "$(uname)" == "Darwin" ]]; then
      sudo dscacheutil -flushcache || true
      sudo killall -HUP mDNSResponder || true
    fi
  fi
fi
[[ "$(resolve)" == "127.0.0.1" ]] || fail "$HOST does not resolve to 127.0.0.1."
ok "$HOST resolves to 127.0.0.1"

# ---------------------------------------------------------------------------
step "Site API"
# ---------------------------------------------------------------------------
API_PATTERN='https://[a-z0-9]+\.execute-api\.[a-z0-9-]+\.amazonaws\.com/[A-Za-z0-9_-]+/'

if [[ -n "$PREVIEW" ]]; then
  PREVIEW="${PREVIEW%/}"
  [[ "$PREVIEW" =~ ^https?:// ]] || PREVIEW="https://$PREVIEW"
  html=$(curl -fsSL "$PREVIEW/") || fail "Cannot load $PREVIEW."
  # The build puts the API URL (CMS_APP_API_ENDPOINT) in a script bundle. The
  # minified HTML can write src= with or without quotes.
  for script in $(grep -oE 'src="?/assets/js/[^" >]+\.js' <<<"$html" | sed -E 's/^src="?//'); do
    API=$(curl -fsSL "$PREVIEW$script" | grep -oE "$API_PATTERN" | head -1 || true)
    [[ -n "$API" ]] && break
  done
  [[ -n "$API" ]] || fail "Cannot find the site API in $PREVIEW. Use --api instead."
elif [[ -n "$PR" ]]; then
  command -v aws >/dev/null || fail "--pr needs the AWS CLI. Use --preview or --api instead."
  API=$(aws cloudformation describe-stacks --stack-name "developer-sailpoint-site-$PR" \
    --query "Stacks[0].Outputs[?OutputKey=='DeveloperSailpointAPIGatewayEndpoint'].OutputValue" --output text) ||
    fail "Cannot read stack developer-sailpoint-site-$PR."
fi

if [[ -n "$API" ]]; then
  API="${API%/}/"
  ok "Site API: $API"
else
  warn "No site API. The Log in button will not work. Log in on the forum tab to test the session."
fi

# ---------------------------------------------------------------------------
step "Forum"
# ---------------------------------------------------------------------------
curl -fsS -o /dev/null "$FORUM/site.json" || fail "Cannot reach the forum at $FORUM."
ok "Forum: $FORUM"

# ---------------------------------------------------------------------------
if [[ -n "$API" ]]; then
  step "Log in Lambda"
  # ---------------------------------------------------------------------------
  encoded_page=$(node -e 'process.stdout.write(encodeURIComponent(process.argv[1]))' "$LOCAL_PAGE")
  status_and_location=$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "${API}sso/login?return_to=$encoded_page")
  status=${status_and_location%% *}
  location=${status_and_location#* }
  [[ "$status" == "302" ]] || fail "GET ${API}sso/login answered HTTP $status. Is the PR stack deployed with the log in Lambda?"

  # Read what the Lambda sent to the forum: the mode, the return page and the callback host.
  read -r mode return_to callback_host < <(node -e '
    const url = new URL(process.argv[1]);
    if (url.pathname.endsWith("/session/sso_provider")) {
      const request = new URLSearchParams(Buffer.from(url.searchParams.get("sso"), "base64").toString());
      const nonce = JSON.parse(Buffer.from(request.get("nonce").split(".")[0], "base64url").toString());
      console.log("provider", nonce.r, new URL(request.get("return_sso_url")).host);
    } else if (url.pathname.includes("/auth/")) {
      console.log("direct", url.searchParams.get("origin") || "-", "-");
    } else {
      console.log("unknown", "-", "-");
    }' "$location")

  case "$mode" in
    provider)
      ok "DiscourseConnect mode (the stack has DISCOURSE_CONNECT_SECRET)"
      forum_status=$(curl -s -o /dev/null -w '%{http_code}' "$location")
      if [[ "$forum_status" =~ ^30[0-9]$ ]]; then
        ok "The forum accepted the signed request"
      elif [[ "$forum_status" == "404" ]]; then
        warn "The forum has no DiscourseConnect provider (HTTP 404)."
        echo "        In Discourse, turn on 'enable discourse connect provider', and add this entry to"
        echo "        'discourse connect provider secrets':"
        echo "          $callback_host|<the DISCOURSE_CONNECT_SECRET value>"
      else
        warn "The forum rejected the signed request (HTTP $forum_status)."
        echo "        In Discourse, 'discourse connect provider secrets' needs this entry:"
        echo "          $callback_host|<the DISCOURSE_CONNECT_SECRET value>"
      fi
      ;;
    direct)
      warn "Direct mode (the stack has no DISCOURSE_CONNECT_SECRET). After sign-in, the forum keeps you on the forum."
      echo "        Log in still works. Go back to the local tab, and reload it."
      ;;
    *) fail "The Lambda sent an unexpected redirect: $location" ;;
  esac

  if [[ "$mode" == "provider" ]]; then
    if [[ "$return_to" == "$LOCAL_PAGE" ]]; then
      ok "After sign-in, the Lambda returns you to $LOCAL_PAGE"
    else
      warn "After sign-in, the Lambda returns you to $return_to, not the local site."
      echo "        The stack needs LocalTestHost=$HOST. The deploy workflow sets it on PR stacks. Redeploy the PR."
    fi
  fi
fi

[[ "$CHECK_ONLY" == "1" ]] && { step "Checks done ($WARNINGS warnings)"; exit 0; }

# ---------------------------------------------------------------------------
step "Certificate"
# ---------------------------------------------------------------------------
mkdir -p "$STATE"
CERT="$STATE/$HOST.pem"
KEY="$STATE/$HOST-key.pem"
if [[ ! -s "$CERT" ]] || ! openssl x509 -checkend 86400 -noout -in "$CERT" >/dev/null 2>&1; then
  openssl req -x509 -newkey rsa:2048 -nodes -days 30 -subj "/CN=$HOST" \
    -addext "subjectAltName=DNS:$HOST" -keyout "$KEY" -out "$CERT" >/dev/null 2>&1 ||
    fail "openssl could not make a certificate."
fi
ok "Self-signed certificate: $CERT (the test Chrome profile accepts it)"

# ---------------------------------------------------------------------------
step "Local site"
# ---------------------------------------------------------------------------
if command -v lsof >/dev/null && lsof -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; then
  fail "Port $PORT is in use. Stop the other dev server first."
fi

LOG="$STATE/dev-server.log"
cleanup() {
  if [[ -n "${SERVER_PID:-}" ]]; then
    pkill -P "$SERVER_PID" 2>/dev/null || true
    kill "$SERVER_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT INT TERM

echo "  Starting the site (log: $LOG). The first build takes a few minutes."
(
  cd "$ROOT"
  export DOCUSAURUS_HTTPS=true DOCUSAURUS_SSL_CRT_FILE="$CERT" DOCUSAURUS_SSL_KEY_FILE="$KEY"
  export DOCUSAURUS_DISABLE_LAST_UPDATE=true DISCOURSE_URL="$FORUM" BROWSER=none
  [[ -n "$API" ]] && export CMS_APP_API_ENDPOINT="$API"
  exec npm run "$NPM_SCRIPT" -- --host "$HOST" --no-open
) >"$LOG" 2>&1 &
SERVER_PID=$!

for _ in $(seq 1 600); do
  kill -0 "$SERVER_PID" 2>/dev/null || { tail -20 "$LOG"; fail "The site stopped. See $LOG."; }
  curl -sk -o /dev/null "$LOCAL_ORIGIN/" && break
  sleep 2
done
curl -sk -o /dev/null "$LOCAL_ORIGIN/" || fail "The site did not start in 20 minutes. See $LOG."
ok "The site runs at $LOCAL_ORIGIN"

# ---------------------------------------------------------------------------
step "Browser"
# ---------------------------------------------------------------------------
CHROME_FLAGS=(--user-data-dir="$PROFILE" --disable-web-security --ignore-certificate-errors
  --no-first-run --no-default-browser-check)
if [[ "$OPEN_BROWSER" == "1" ]]; then
  if [[ "$(uname)" == "Darwin" ]] && [[ -d "/Applications/Google Chrome.app" ]]; then
    open -na "Google Chrome" --args "${CHROME_FLAGS[@]}" "$LOCAL_PAGE"
  elif command -v google-chrome >/dev/null; then
    google-chrome "${CHROME_FLAGS[@]}" "$LOCAL_PAGE" >/dev/null 2>&1 &
  else
    warn "Chrome not found. Open $LOCAL_PAGE in a Chrome started with: ${CHROME_FLAGS[*]}"
  fi
  ok "Opened a test Chrome profile ($PROFILE) with CORS checks off"
fi

cat <<EOF

${BOLD}Test in the test Chrome window only:${RESET}
  1. Click Log in. After the SailPoint sign-in, you come back to $LOCAL_PAGE.
     (No site API, or direct mode: log in at $FORUM, then reload the local tab.)
  2. Your avatar is in the header. Open the menu. Your name and username show.
  3. Open a blog post. Like a comment, post a comment, and turn notifications on.
     ${YELLOW}This is the real forum. Use a test topic, or delete what you post.${RESET}
  4. Log out from the avatar menu. The header shows Log in again.
  If reading works but posting fails with HTTP 403, report it: the forum rejects
  writes from another origin, and that also affects the move to a new domain.

Close the test Chrome window when you finish. Press Ctrl+C here to stop the site.
EOF

wait "$SERVER_PID"
