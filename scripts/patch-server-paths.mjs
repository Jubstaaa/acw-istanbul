// Payload/webpack bake the build machine's absolute project path into .next as
// both file:// URLs (via import.meta.url — e.g. payload/dist/index.js) and bare
// module paths. On the Windows/iisnode host a POSIX build path is an invalid
// file URL, so getPayload() throws ERR_INVALID_FILE_URL_PATH and every SSR
// route (/admin, /api/*) 500s. This rewrites the baked build root to the real
// runtime root so the build is portable from a Linux/macOS builder to Windows.
//
//   BUILD_ROOT  — absolute project path at build time (default: process.cwd())
//   SERVER_ROOT — absolute app root on the host, forward slashes, no trailing /
//
// file:// URLs keep three slashes (file:///C:/...), bare paths become C:/... —
// Windows accepts forward slashes for filesystem paths.
import { readdirSync, statSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'

const BUILD_ROOT = process.env.BUILD_ROOT || process.cwd()
const SERVER_ROOT = process.env.SERVER_ROOT || 'C:/Inetpub/vhosts/test.acwistanbul.com/httpdocs'
const TARGET = process.env.PATCH_TARGET || '.next'
const EXT = /\.(js|mjs|cjs|json|html|rsc|body|meta|map)$/

let patched = 0

function patch(file) {
    const s = readFileSync(file, 'utf8')
    if (!s.includes(BUILD_ROOT)) return
    const out = s
        .split('file://' + BUILD_ROOT)
        .join('file:///' + SERVER_ROOT)
        .split(BUILD_ROOT)
        .join(SERVER_ROOT)
    if (out !== s) {
        writeFileSync(file, out)
        patched++
    }
}

function walk(dir) {
    for (const entry of readdirSync(dir)) {
        const p = join(dir, entry)
        const st = statSync(p)
        if (st.isDirectory()) walk(p)
        else if (EXT.test(entry)) patch(p)
    }
}

walk(TARGET)
console.log(`patch-server-paths: ${patched} files rewritten\n  ${BUILD_ROOT}\n  -> ${SERVER_ROOT}`)
