#!/usr/bin/env bash
# Builds a static copy of the site for cPanel / Apache shared hosting and zips it.
# Usage: SITE_URL=https://www.your-domain.com bash scripts/build-cpanel.sh
# Output: dist/zytech-cpanel.zip (upload and extract into public_html)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SITE_URL="${SITE_URL:-https://zytechdigitalsolutions.com}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

# Build in a copy: the Node.js API route cannot be part of a static export,
# so it is left out here and replaced by cpanel/contact.php.
rsync -a --exclude .git --exclude .next --exclude out --exclude dist --exclude node_modules \
  --exclude test-results --exclude playwright-report --exclude tests "$ROOT/" "$WORK/"
# Turbopack does not follow a symlinked node_modules, so copy it (a fast clone on macOS).
cp -Rc "$ROOT/node_modules" "$WORK/node_modules" 2>/dev/null || cp -R "$ROOT/node_modules" "$WORK/node_modules"
rm -rf "$WORK/app/api"

(cd "$WORK" && STATIC_EXPORT=1 NEXT_TELEMETRY_DISABLED=1 \
  NEXT_PUBLIC_SITE_URL="$SITE_URL" NEXT_PUBLIC_CONTACT_ENDPOINT=/contact.php \
  npx next build)

cp "$ROOT/cpanel/.htaccess" "$ROOT/cpanel/contact.php" "$ROOT/cpanel/contact-config.php" "$WORK/out/"

mkdir -p "$ROOT/dist"
rm -f "$ROOT/dist/zytech-cpanel.zip"
(cd "$WORK/out" && zip -qr -X "$ROOT/dist/zytech-cpanel.zip" .)
echo "Created dist/zytech-cpanel.zip for $SITE_URL"
