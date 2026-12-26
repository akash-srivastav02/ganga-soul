export default function imageLoader({ src }: { src: string }): string {
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) {
    return src;
  }
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const path = src.startsWith('/') ? src : `/${src}`;
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) {
    return path;
  }
  return `${basePath}${path}`;
}
