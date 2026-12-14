import type { NextConfig } from "next";

// Pages merged in version 2.0. Their old addresses keep working: each one now
// opens the section of the merged page it became (in every language; Russian
// has no prefix). Redirects run before src/proxy.ts.
const MOVED: [from: string, to: string][] = [
  ["/stack", "/skills#stack"],
  ["/tools", "/skills#tools"],
  ["/experience", "/about#path"],
  ["/now", "/about#now"],
  ["/contact", "/order#contacts"],
  ["/estimate", "/order#estimate"],
];

const nextConfig: NextConfig = {
  // Russian has no prefix in the address bar: /projects is served by
  // src/app/[lang] as /ru/projects. afterFiles runs after public files and API
  // routes and before dynamic routes, so it never catches /shop-art/…, /api/…
  // or /_next/…, and the [lang] segment never sees "projects" as a language.
  // /uk/… and /en/… (and a typed /ru/…, which src/proxy.ts redirects) are left
  // alone. Done here and not in the proxy: see the comment in src/proxy.ts.
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/ru" },
        { source: "/:first((?!(?:uk|en|ru|api|_next)(?:/|$))[^/]+)/:rest*", destination: "/ru/:first/:rest*" },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return MOVED.flatMap(([from, to]) => [
      { source: from, destination: to, permanent: true },
      { source: `/:lang(uk|en)${from}`, destination: `/:lang${to}`, permanent: true },
    ]);
  },
};

export default nextConfig;
