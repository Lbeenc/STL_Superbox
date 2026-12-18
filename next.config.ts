import type { NextConfig } from "next";

/**
 * STATIC_EXPORT=true builds plain HTML/CSS/JS into `out/` for GitHub Pages
 * (see .github/workflows/deploy-pages.yml). Pages can't run the API routes,
 * so online checkout and the forms are switched off in that build.
 * PAGES_BASE_PATH is the repo path the site is served under, e.g. "/STL_Superbox".
 */
const staticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.PAGES_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  ...(staticExport && {
    output: "export",
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  env: {
    NEXT_PUBLIC_STATIC_EXPORT: staticExport ? "true" : "false",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
