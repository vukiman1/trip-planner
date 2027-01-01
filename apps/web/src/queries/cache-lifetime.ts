const DAY_MS = 24 * 60 * 60 * 1000

// Browsers fire timers above about 24 days at once, which would empty the cache.
export const CACHE_LIFETIME_MS = 14 * DAY_MS
