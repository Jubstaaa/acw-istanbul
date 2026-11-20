// The Spaces CDN edge in front of the acw bucket. next.config.ts imports it for
// the next/image allow-list and the CSP, so the three cannot drift. Kept in
// sync with S3_BUCKET/S3_REGION in src/payload.config.ts.
export const CDN_BASE = 'https://acw.fra1.cdn.digitaloceanspaces.com'
