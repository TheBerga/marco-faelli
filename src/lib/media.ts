import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/media/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

/**
 * Resolve an image path written by the CMS (`/media/photo.jpg`) to the imported
 * asset in `src/media`, so it can be optimized. Returns undefined for external
 * URLs or files that no longer exist.
 */
export function resolveMedia(path?: string): ImageMetadata | undefined {
  if (!path?.startsWith('/media/')) return undefined;
  return files[`/src${decodeURIComponent(path)}`]?.default;
}
