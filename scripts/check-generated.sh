#!/bin/sh
set -eu

files='src/payload-types.ts src/app/(payload)/admin/importMap.js'

PAYLOAD_SECRET="${PAYLOAD_SECRET:-generated-check}" payload generate:types
PAYLOAD_SECRET="${PAYLOAD_SECRET:-generated-check}" payload generate:importmap

# shellcheck disable=SC2086
if ! git diff --exit-code -- $files; then
    echo 'Generated Payload files are stale. Run `bun run generate:types && bun run generate:importmap` and commit the result.' >&2
    exit 1
fi
echo 'Generated Payload files match the config.'
