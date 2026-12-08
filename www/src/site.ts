// Where the docs and registry are published. A build can point elsewhere with
// VITE_SITE_URL (e.g. a local preview).
export const SITE = (import.meta.env.VITE_SITE_URL || 'https://fezcode.com/daylight-ui').replace(/\/$/, '');
export const REGISTRY = `${SITE}/r`;
/** The CLI, packed as a tarball on the same site: npx can run it without npm publish. */
export const CLI = `${SITE}/daylight.tgz`;
export const REPO = 'https://github.com/fezcode/daylight-ui';
