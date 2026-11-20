#!/bin/sh
# Decides whether a Dependabot update must wait for a human. Payload can need a
# schema migration, and the framework packages (next, react, tailwind) change
# prerendering, the RSC runtime and the generated CSS.
#   needs-review.sh "<comma-separated package names>"
# Exits 10 when the update may merge on its own, and 0 when it needs review.
# Only 10 means safe, so any error (exit 1, 2, 127...) also holds the update.
set -eu

names="$1"
[ -n "$(printf '%s' "$names" | tr -d '[:space:],')" ] || exit 0

IFS=','
for name in $names; do
    name=$(printf '%s' "$name" | tr -d '[:space:]')
    case "$name" in
        payload | @payloadcms/* | \
            next | @next/* | eslint-config-next | \
            react | react-dom | @types/react | @types/react-dom | \
            tailwindcss | @tailwindcss/*)
            exit 0
            ;;
    esac
done
exit 10
