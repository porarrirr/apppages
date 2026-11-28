export const name = 'Mesh Toolkit';
export const supportEmail = 'support@rarari.org';

const listing = import.meta.env.PUBLIC_APP_STORE_URL?.trim();
export const appStoreUrl = listing?.startsWith('https://apps.apple.com/') ? listing : undefined;

export function sitePath(path = '') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
