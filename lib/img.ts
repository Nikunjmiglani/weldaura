
/**
 * All website images are served locally from /public/images.
 *
 * Next.js maps:
 * public/images/example.jpg -> /images/example.jpg
 *
 * No dependency on the old WordPress website.
 */

export const IMG_BASE = "/images";

export const img = (file: string): string => {
  return `${IMG_BASE}/${file}`;
};
