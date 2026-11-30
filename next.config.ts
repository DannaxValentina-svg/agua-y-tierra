import type { NextConfig } from "next";

// `STATIC_EXPORT=1 next build` writes a static copy of the page to
// `dist-export/`, which `scripts/build-offline.mjs` then folds into a
// single self-contained HTML file that opens without internet.
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(staticExport && {
    output: "export",
    distDir: "dist-export",
    // No image server in a static file: images are served as they are.
    images: { unoptimized: true },
  }),
  experimental: {
    agentFeedback: true,
  },
  // Both turn on PPR, which a static export cannot use; the page uses no
  // cache component features, so the export simply leaves them off.
  cacheComponents: !staticExport,
  partialPrefetching: !staticExport,
  turbopack: {
    rules: {
      "*.css": {
        // Skip CSS Modules: re-emitting them `as: "*.css"` turns them into
        // global CSS, so their imported class names come back undefined.
        condition: { not: { path: "*.module.css" } },
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
