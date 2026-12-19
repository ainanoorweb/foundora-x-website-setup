#!/usr/bin/env bash
# Static build for GitHub Pages → ./out
# Usage: BASE_PATH=/foundora-x-website-setup NEXT_PUBLIC_SITE_URL=https://<user>.github.io/<repo> bash scripts/build-pages.sh
set -euo pipefail
cd "$(dirname "$0")/.."
# A static host can't run API routes: park them during the build, restore afterwards.
mkdir -p .pages-tmp
[ -d app/api ] && mv app/api .pages-tmp/api
trap '[ -d .pages-tmp/api ] && mv .pages-tmp/api app/api; rmdir .pages-tmp 2>/dev/null || true' EXIT
STATIC_EXPORT=true npx next build
touch out/.nojekyll   # let GitHub Pages serve the _next/ folder
