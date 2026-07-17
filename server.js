// Custom Next.js server for Plesk (Windows/iisnode) hosting where the platform
// injects the listen target via process.env.PORT (a named pipe on Windows).
// Next's request handler also serves /_next/static and public/ assets, so a
// single handler covers the whole app (pages, Payload /admin, API routes).
const { createServer } = require('http')
const next = require('next')

const app = next({ dev: false })
const handle = app.getRequestHandler()

app.prepare()
    .then(() => {
        createServer((req, res) => handle(req, res)).listen(process.env.PORT || 3000)
    })
    .catch((err) => {
        console.error('Failed to start Next.js server:', err)
        process.exit(1)
    })
