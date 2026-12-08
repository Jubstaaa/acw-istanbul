import { isIP } from 'node:net'

export function clientIp(req: Request): null | string {
    const ip = req.headers.get('cf-connecting-ip')?.trim()
    return ip && isIP(ip) ? ip : null
}
