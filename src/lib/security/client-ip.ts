import { isIP } from 'node:net'

// Only Caddy can reach the app (it is published on 127.0.0.1 alone), and the
// acwistanbul.com block sets X-Real-IP to {remote_host}, the socket address,
// replacing whatever the visitor sent. X-Forwarded-For is deliberately not read:
// it is a client-extendable chain, and trusting its first hop would let anyone
// pick their own rate-limit bucket if the proxy config ever changed. Never
// CF-Connecting-IP either: no Cloudflare proxy sits in front of this site.
export function clientIp(req: Request): string | null {
    const real = req.headers.get('x-real-ip')?.trim()
    return real && isIP(real) ? real : null
}
