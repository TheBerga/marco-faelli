import { existsSync } from 'node:fs';
import path from 'node:path';

const MEDIA_DIR = path.resolve('src/media');

function walk(node, fn) {
  fn(node);
  if (node.children) for (const child of node.children) walk(child, fn);
}

/**
 * The CMS writes images uploaded in an article as `/media/photo.jpg`.
 * Rewrite them to a relative path into `src/media` so Astro optimizes them
 * (resize + WebP) like any other local image. Missing files are left untouched
 * so a deleted photo never breaks the build.
 */
export function remarkMedia() {
  return (tree, file) => {
    if (!file.path) return;
    walk(tree, (node) => {
      if (node.type !== 'image' || !node.url?.startsWith('/media/')) return;
      const target = path.join(MEDIA_DIR, decodeURIComponent(node.url.slice('/media/'.length)));
      if (!existsSync(target)) return;
      let relative = path.relative(path.dirname(file.path), target).split(path.sep).join('/');
      if (!relative.startsWith('.')) relative = `./${relative}`;
      node.url = relative;
    });
  };
}
