// GitHub Pages serves this site from /ganga-soul/, so local image paths
// need that prefix in production. The workflow sets NEXT_PUBLIC_BASE_PATH
// during the Actions build; locally it is unset and paths stay at root,
// so `npm run dev` on localhost keeps working unchanged.
// (images.unoptimized bypassed Next's basePath prefixing, which is why
// every image 404'd on the live site.)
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
