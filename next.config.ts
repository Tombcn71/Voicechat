import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  serverExternalPackages: ["playwright-core", "@sparticuz/chromium"],
  // Ship the browser binaries (and playwright's data files) with the demo function on Vercel.
  outputFileTracingIncludes: {
    "/api/demo": ["./node_modules/@sparticuz/chromium/bin/**/*", "./node_modules/playwright-core/**/*"],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    // Short share links: /d/abc123 -> the demo page (language comes from the stored demo)
    return [
      { source: "/d/:id", destination: "/nl/d/:id" },
      // Dutch is the default language and has no /nl in its address.
      { source: "/", destination: "/nl" },
      { source: "/:path((?!en(?:/|$)|nl(?:/|$)|api/|_next/|d/|.*\\.[a-z0-9]+$).+)", destination: "/nl/:path" },
    ];
  },
  async redirects() {
    const sectors = ["administratiekantoren", "adviesbureaus", "opleidingsinstituten"];
    const old: Record<string, string> = {
      gestorias: "administratiekantoren",
      inmobiliarias: "adviesbureaus",
      formacion: "opleidingsinstituten",
      instaladores: "adviesbureaus",
      makelaars: "adviesbureaus",
      installateurs: "adviesbureaus",
      ...Object.fromEntries(sectors.map((s) => [s, s])),
    };
    return [
      // /nl is the default language: show the address without it.
      { source: "/nl", destination: "/", permanent: false },
      { source: "/nl/:path*", destination: "/:path*", permanent: false },
      // Old page addresses keep working (/sectores/ and /sectoren/ both go to the design's page names).
      ...["sectores", "sectoren"].flatMap((dir) =>
        Object.entries(old).map(([from, to]) => ({
          source: `/:lang/${dir}/${from}`,
          destination: `/:lang/${to}`,
          permanent: true,
        })),
      ),
    ];
  },
};

export default nextConfig;
