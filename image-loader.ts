// Static hosting (GitHub Pages) has no image optimizer, so serve the original
// file. basePath is not added to next/image src automatically, so add it here.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (/^https?:\/\//.test(src)) return src;
  return `${basePath}${src}?w=${width}`;
}
