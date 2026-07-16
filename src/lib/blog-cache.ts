// Shared cache tag for blog data — used by lib/blog (unstable_cache) and the
// Posts collection hooks (revalidateTag). Kept dependency-free to avoid cycles.
export const POSTS_TAG = 'posts'
