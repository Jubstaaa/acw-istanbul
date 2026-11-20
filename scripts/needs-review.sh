#!/bin/sh
# Exits 0 when a Dependabot update touches a package that must wait for a human:
# Payload (a release can need a schema migration) and the framework packages
# (next, react, tailwind), whose updates change prerendering, the RSC runtime
# and the generated CSS. Exits 1 when the update may merge on its own.
#   needs-review.sh "<comma-separated package names>"
set -eu

IFS=','
for name in $1; do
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
exit 1
