// Reads the Sanity connection values from the environment.
// Until NEXT_PUBLIC_SANITY_PROJECT_ID is set (in .env.local), the site
// falls back to the local placeholder listings — so nothing breaks before
// the CMS exists.

export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-06-01";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const isSanityConfigured = Boolean(projectId);
