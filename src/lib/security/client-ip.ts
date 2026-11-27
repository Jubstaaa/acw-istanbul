import { isIP } from 'node:net'

export function clientIp(req: Request): null | string {
    const real = req.headers.get('x-real-ip')?.trim()
    return real && isIP(real) ? real : null
}
