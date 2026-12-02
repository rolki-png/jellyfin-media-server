#!/usr/bin/env bash
# Control adapter for the trusted issue loop: real-UI drive of a stack web app.
#   ui-drive.sh <plan.json> <out-dir>     drive, then write final.png, recording.webm, aria.yml, steps.txt
#   ui-drive.sh --login <url> <name>      human-only: save a signed-in session for login-gated UIs
# Playwright lives outside the repo so clones stay clean; it uses the system Chrome.
set -euo pipefail
prefix="${ISSUE_LOOP_PW_PREFIX:-$HOME/.cache/issue-loop}"
if [[ ! -d "$prefix/node_modules/playwright" ]]; then
  npm i --prefix "$prefix" playwright@1.65.1 --no-audit --no-fund >/dev/null
fi
# recordVideo uses Playwright's own FFmpeg, not Chrome's codecs; install is a no-op once cached.
"$prefix/node_modules/.bin/playwright" install ffmpeg >/dev/null
here="$(cd "$(dirname "$0")" && pwd)"
if [[ "${1:-}" == "--login" ]]; then
  shift
  NODE_PATH="$prefix/node_modules" exec node "$here/save-session.cjs" "$@"
fi
NODE_PATH="$prefix/node_modules" exec node "$here/ui-drive.cjs" "$@"
