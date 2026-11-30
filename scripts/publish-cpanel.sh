#!/usr/bin/env bash
# Builds the static site and pushes it to the `cpanel-deploy` branch.
# cPanel (Git Version Control) pulls that branch and .cpanel.yml copies it into public_html.
# Usage: bash scripts/publish-cpanel.sh
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SITE_URL="${SITE_URL:-https://zytechdigitalsolutions.com}"
BRANCH=cpanel-deploy
SRC_COMMIT="$(git -C "$ROOT" rev-parse --short HEAD)"

SITE_URL="$SITE_URL" bash "$ROOT/scripts/build-cpanel.sh"

WT="$(mktemp -d)"
trap 'git -C "$ROOT" worktree remove --force "$WT" >/dev/null 2>&1 || rm -rf "$WT"' EXIT

if git -C "$ROOT" ls-remote --exit-code --heads origin "$BRANCH" >/dev/null; then
  git -C "$ROOT" fetch -q origin "$BRANCH"
  git -C "$ROOT" worktree add -q --detach "$WT" "origin/$BRANCH"
else
  git -C "$ROOT" worktree add -q --detach "$WT"
  git -C "$WT" checkout -q --orphan "$BRANCH"
fi

# Replace everything with the fresh build.
find "$WT" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
(cd "$WT" && unzip -q "$ROOT/dist/zytech-cpanel.zip")
cp "$ROOT/cpanel/.cpanel.yml" "$WT/.cpanel.yml"

git -C "$WT" add -A
if git -C "$WT" diff --cached --quiet; then
  echo "No changes to publish."
  exit 0
fi
git -C "$WT" commit -q -m "Site build from $SRC_COMMIT"
git -C "$WT" push -q origin "HEAD:refs/heads/$BRANCH"
echo "Pushed build of $SRC_COMMIT to $BRANCH. In cPanel: Git Version Control > Manage > Pull or Deploy > Update from Remote, then Deploy HEAD Commit."
