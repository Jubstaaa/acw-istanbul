// The Spaces CDN edge in front of the acw bucket (S3_BUCKET/S3_REGION in
// src/payload.config.ts). next.config.ts and payload.config.ts import it for the
// next/image allow-list, the CSP and the upload URLs, so they cannot drift.
export const CDN_BASE = 'https://acw.fra1.cdn.digitaloceanspaces.com'
