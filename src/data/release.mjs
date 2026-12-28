const previewOrigin = 'https://great-lakes-immigration-preview.chakshu2500.chatgpt.site';
const configuredOrigin = process.env.SITE_URL;

export const indexable = process.env.SITE_INDEXABLE === 'true';
export const origin = new URL(configuredOrigin || previewOrigin);

if (origin.protocol !== 'https:' || origin.href !== `${origin.origin}/`) {
  throw new Error('SITE_URL must be an HTTPS origin without a path, query, or credentials.');
}

if (indexable && !configuredOrigin) {
  throw new Error('An indexable build requires the approved production origin in SITE_URL.');
}
