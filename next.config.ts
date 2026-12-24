import type { NextConfig } from "next";

// GitHub Pages serves this repo from /ganga-soul/. The Actions workflow
// sets NEXT_PUBLIC_BASE_PATH=/ganga-soul for the build; locally it is
// unset, so `npm run dev` keeps serving from localhost:3000/ unchanged.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  // Custom loader prefixes image paths with basePath (see image-loader.ts).
  // Do not use images.unoptimized: it bypasses basePath prefixing, which
  // made every image 404 on the live GitHub Pages site.
  images: { loader: "custom", loaderFile: "./image-loader.ts" },
};

export default nextConfig;
