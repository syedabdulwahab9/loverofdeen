// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Every page is also written as a plain HTML file at build time, so the site can be served by
    // ordinary static hosting (the owner deploys from GitHub to their own domain), not only by Lovable.
    // /admin and /auth render nothing user-specific on the server: sign-in happens in the browser.
    pages: [
      { path: "/" }, { path: "/about" }, { path: "/mission" }, { path: "/programs" }, { path: "/activities" },
      { path: "/team" }, { path: "/gallery" }, { path: "/news" }, { path: "/contact" }, { path: "/donate" },
      { path: "/auth" }, { path: "/admin" },
    ],
    prerender: { enabled: true, autoStaticPathsDiscovery: false },
  },
});
