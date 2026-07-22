// Custom Next.js server for Plesk (Windows/iisnode) hosting where the platform
// injects the listen target via process.env.PORT (a named pipe on Windows).
// Next's request handler also serves /_next/static and public/ assets, so a
// single handler covers the whole app (pages, Payload /admin, API routes).
//
// /__deploy?token=... — CI deploy hook (no SSH on this host). GitHub Actions
// uploads deploy.zip + .deploytoken via FTP, then hits this endpoint. It
// extracts the zip into a staging dir, swaps .next, copies the rest over the
// app root, and finally touches web.config so iisnode recycles the process
// with the new build. The HTTP server starts even if the current .next is
// broken, so a failed build can always be recovered by the next deploy.
const { createServer } = require('http')
const { spawnSync } = require('child_process')
const { timingSafeEqual } = require('crypto')
const fs = require('fs')
const path = require('path')

const root = __dirname

function tokenOk(url) {
    let expected = ''
    try {
        expected = fs.readFileSync(path.join(root, '.deploytoken'), 'utf8').trim()
    } catch {
        return false
    }
    const a = Buffer.from(url.searchParams.get('token') || '')
    const b = Buffer.from(expected)
    return expected.length > 0 && a.length === b.length && timingSafeEqual(a, b)
}

function extract(zip, dest) {
    // Windows Server ships bsdtar (handles zip); PowerShell as fallback.
    const tar = spawnSync('tar', ['-xf', zip, '-C', dest], { encoding: 'utf8' })
    if (tar.status === 0) return
    const ps = spawnSync(
        'powershell',
        [
            '-NoProfile',
            '-Command',
            `Expand-Archive -LiteralPath '${zip}' -DestinationPath '${dest}' -Force`,
        ],
        { encoding: 'utf8' }
    )
    if (ps.status !== 0) {
        throw new Error(
            `extract failed. tar: ${tar.stderr || tar.error} | powershell: ${ps.stderr || ps.error}`
        )
    }
}

// A running Payload process holds payload-data/acw.db open, so it can't be
// overwritten via FTP on Windows (550). New databases are uploaded out-of-band
// as acw.db.new and swapped in here at boot — before Next/Payload opens the DB,
// so the file is not yet locked. The old DB is kept as a timestamped backup.
function swapPendingDb() {
    const dir = path.join(root, 'payload-data')
    const pending = path.join(dir, 'acw.db.new')
    const live = path.join(dir, 'acw.db')
    if (!fs.existsSync(pending)) return
    // A recycle can briefly overlap: the draining old process still holds
    // acw.db, so the rename fails with a lock error. Retry with a synchronous
    // wait until the old process exits (usually within a second or two).
    const sleep = ms =>
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms)
    for (let attempt = 1; attempt <= 20; attempt++) {
        try {
            if (fs.existsSync(live)) {
                fs.renameSync(live, path.join(dir, `acw.db.bak-${Date.now()}`))
            }
            fs.renameSync(pending, live)
            console.log('swapped in acw.db.new')
            return
        } catch (err) {
            if (attempt === 20) {
                console.error('db swap gave up:', err)
                return
            }
            sleep(500)
        }
    }
}

// Old builds can't always be deleted while iisnode holds file locks, so
// deletions are best-effort and retried on every deploy.
function removeStaleBuilds(log) {
    for (const name of fs.readdirSync(root)) {
        if (
            name.startsWith('.next-old') ||
            name.startsWith('.next-del') ||
            name === '.deploy-staging' ||
            // iisnode stdout/stderr logs are served as static files by web.config
            // (info leak) — the app-pool identity owns them, so drop them here.
            name === 'iisnode' ||
            name === 'iisnode-logs'
        ) {
            try {
                fs.rmSync(path.join(root, name), { recursive: true, force: true })
                log.push(`removed ${name}`)
            } catch (err) {
                log.push(`kept ${name} (${err.message})`)
            }
        }
    }
}

// iisnode recycles the process when a watched file (web.config or any root
// *.js like server.js) changes. Copying these DURING the deploy would recycle
// mid-work and drop the response, so they are deferred until after the success
// response has flushed, then written atomically (temp + rename).
const WATCHED = ['server.js', 'web.config']

function deploy(res) {
    const log = []
    const zip = path.join(root, 'deploy.zip')
    if (!fs.existsSync(zip)) {
        res.statusCode = 404
        res.end('no deploy.zip')
        return
    }
    removeStaleBuilds(log)

    const staging = path.join(root, '.deploy-staging')
    fs.rmSync(staging, { recursive: true, force: true })
    fs.mkdirSync(staging, { recursive: true })
    extract(zip, staging)
    log.push('extracted deploy.zip')

    const liveNext = path.join(root, '.next')
    if (fs.existsSync(liveNext)) {
        fs.renameSync(liveNext, path.join(root, `.next-del-${Date.now()}`))
    }
    fs.renameSync(path.join(staging, '.next'), liveNext)
    log.push('.next swapped')

    for (const name of fs.readdirSync(staging)) {
        if (WATCHED.includes(name)) continue
        fs.cpSync(path.join(staging, name), path.join(root, name), {
            recursive: true,
            force: true,
        })
    }
    fs.rmSync(zip, { force: true })
    log.push('runtime files copied')

    res.end(log.join('\n') + '\ndeployed ok, recycling')

    // Deferred: watched files last, so iisnode recycles exactly once into the
    // new build+server AFTER the CI success response above has been sent.
    setTimeout(() => {
        try {
            for (const name of WATCHED) {
                const from = path.join(staging, name)
                if (!fs.existsSync(from)) continue
                const dest = path.join(root, name)
                const tmp = dest + '.deploytmp'
                fs.copyFileSync(from, tmp)
                fs.renameSync(tmp, dest)
            }
            const cfg = path.join(root, 'web.config')
            const now = new Date()
            fs.utimesSync(cfg, now, now)
            fs.rmSync(staging, { recursive: true, force: true })
        } catch (err) {
            console.error('post-deploy recycle step failed:', err)
        }
    }, 750)
}

let handleNext = null
let nextError = null
let readyPromise = null

createServer((req, res) => {
    const url = new URL(req.url, 'http://localhost')
    if (url.pathname === '/__deploy') {
        if (!tokenOk(url)) {
            res.statusCode = 403
            res.end('forbidden')
            return
        }
        try {
            deploy(res)
        } catch (err) {
            res.statusCode = 500
            res.end(`deploy failed: ${err.message}`)
        }
        return
    }
    if (!handleNext) {
        // Cold start after an iisnode recycle: hold the request until Next
        // finishes preparing instead of bouncing it with a placeholder (which
        // showed "app starting" and forced a manual refresh).
        if (!readyPromise) {
            res.statusCode = 503
            res.end('app starting')
            return
        }
        readyPromise.then(() => {
            if (handleNext) return handleNext(req, res)
            res.statusCode = 503
            res.end(nextError ? `app failed to start: ${nextError.message}` : 'app starting')
        })
        return
    }
    handleNext(req, res)
}).listen(process.env.PORT || 3000)

// Swap in a pending DB upload before Payload opens the database (see above).
try {
    swapPendingDb()
} catch {}

// Best-effort cleanup on every boot: old builds and web-served iisnode logs
// that the FTP user can't delete (owned by the app-pool identity that runs us).
try {
    removeStaleBuilds([])
} catch {}

try {
    const next = require('next')
    const app = next({ dev: false })
    // Resolves (never rejects) once prepare settles; the request handler waits
    // on it during cold start. On failure nextError is set and stays resolved.
    readyPromise = app
        .prepare()
        .then(() => {
            handleNext = app.getRequestHandler()
        })
        .catch((err) => {
            nextError = err
            console.error('Failed to start Next.js server:', err)
        })
} catch (err) {
    nextError = err
    readyPromise = Promise.resolve()
    console.error('Failed to load Next.js:', err)
}
