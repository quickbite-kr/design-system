#!/usr/bin/env bash
#
# Syncs design-system source from the dolharupang-next monorepo into this repo.
# Overwrites: shared/ui, shared/ui-patterns, shared/lib, app/globals.css, public/fonts.
#
# Post-sync, strips jeju-pay-* components/lib that must not appear in the
# public Storybook (see prune_domain_content).
#
# Usage:
#   bash scripts/sync-from-web.sh                      # default: ../dolharupang-next
#   bash scripts/sync-from-web.sh /path/to/web-repo

set -euo pipefail

DS_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEB_ROOT="${1:-$DS_ROOT/../dolharupang-next}"
WEB_APP="$WEB_ROOT/apps/web"

if [ ! -d "$WEB_APP" ]; then
    echo "error: web app not found at $WEB_APP" >&2
    echo "pass the dolharupang-next root path as the first argument." >&2
    exit 1
fi

echo "→ syncing from $WEB_APP"

sync_dir() {
    local src="$1"
    local dst="$2"
    if [ ! -d "$src" ]; then
        echo "  skip (missing): $src"
        return
    fi
    mkdir -p "$dst"
    rsync -a --delete "$src"/ "$dst"/
    echo "  ✓ $dst"
}

sync_file() {
    local src="$1"
    local dst="$2"
    if [ ! -f "$src" ]; then
        echo "  skip (missing): $src"
        return
    fi
    mkdir -p "$(dirname "$dst")"
    cp "$src" "$dst"
    echo "  ✓ $dst"
}

# Remove jeju-pay domain content (terms/privacy/third-party) and prune the
# re-exports from shared/lib/index.ts so the public Storybook build stays clean.
prune_domain_content() {
    echo "→ pruning domain content (jeju-pay-*)"
    rm -rf \
        "$DS_ROOT/shared/ui/jeju-pay-privacy-policy-content" \
        "$DS_ROOT/shared/ui/jeju-pay-terms-of-service-full-content" \
        "$DS_ROOT/shared/ui/jeju-pay-third-party-policy-content"
    rm -f \
        "$DS_ROOT/shared/lib/jeju-pay-reservation-policies.ts" \
        "$DS_ROOT/shared/lib/jeju-pay-service-terms-full.ts"

    local index="$DS_ROOT/shared/lib/index.ts"
    if [ -f "$index" ]; then
        # Drop lines re-exporting from ./jeju-pay-* and the symbol-only lines
        # between their braces. Keeps the rest of the file intact.
        python3 - "$index" <<'PY'
import re, sys
path = sys.argv[1]
src = open(path).read()
# Remove any export {...} from "./jeju-pay-*"; statement (multiline).
cleaned = re.sub(
    r"export\s*\{[^}]*\}\s*from\s*\"\./jeju-pay-[^\"]+\";\s*",
    "",
    src,
    flags=re.DOTALL,
)
# Remove single-line export { X } from "./jeju-pay-*"; as well.
cleaned = re.sub(
    r"export\s*\{[^}]*\}\s*from\s*'\./jeju-pay-[^']+';\s*",
    "",
    cleaned,
    flags=re.DOTALL,
)
open(path, "w").write(cleaned)
PY
        echo "  ✓ cleaned shared/lib/index.ts"
    fi
}

sync_dir  "$WEB_APP/shared/ui"           "$DS_ROOT/shared/ui"
sync_dir  "$WEB_APP/shared/ui-patterns"  "$DS_ROOT/shared/ui-patterns"
sync_dir  "$WEB_APP/shared/lib"          "$DS_ROOT/shared/lib"
sync_dir  "$WEB_APP/public/fonts"        "$DS_ROOT/public/fonts"
sync_file "$WEB_APP/app/globals.css"     "$DS_ROOT/app/globals.css"

prune_domain_content

echo "✓ sync complete"
echo "  review changes with: git status && git diff"
