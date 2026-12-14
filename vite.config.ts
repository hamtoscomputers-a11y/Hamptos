import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import type { Plugin } from "vite";

/**
 * Core Web Vitals: the body font (Instrument Sans, latin subset) is only found
 * after the CSS file has downloaded and parsed, so text first paints in the
 * fallback font and shifts when the web font swaps in. A preload starts the
 * font download together with the CSS. Only the latin file: the latin-ext
 * subset is rarely needed on an English page. Client build only.
 */
function preloadLatinFont(): Plugin {
  return {
    name: "hamtos-preload-latin-font",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        const file = Object.keys(ctx.bundle ?? {}).find((f) =>
          /instrument-sans-latin-wght-normal-[\w-]+\.woff2$/.test(f),
        );
        if (!file) return html;
        return [
          {
            tag: "link",
            attrs: { rel: "preload", as: "font", type: "font/woff2", href: `/${file}`, crossorigin: "" },
            injectTo: "head",
          },
        ];
      },
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => {
  /**
   * Which backend the dev server proxies `/api` and `/upload` to.
   *
   * Defaults to live, so a fresh checkout behaves as it always has. Point it at
   * the local backend while working on an endpoint that has not been deployed
   * yet — otherwise the browser talks to live and a new route comes back as
   * `{"status":false,"error":"Unknown method"}`, which reads like a bug in the
   * code rather than a request sent to the wrong server.
   *
   *   VITE_API_PROXY_TARGET=http://127.0.0.1:8090
   *
   * Use 127.0.0.1 rather than localhost: Node resolves localhost to ::1 first,
   * and PHP's built-in server binds IPv4 only, so the proxy would hang.
   *
   * Read here rather than from `import.meta.env` because this is Node config —
   * it is not part of the client bundle.
   */
  const env = loadEnv(mode, process.cwd(), "");
  const apiTarget = env.VITE_API_PROXY_TARGET || "https://portal.hamtos.com";

  return {
  server: {
    host: "::",
    port: 8080,
    proxy: {
      '/api': {
        target: apiTarget,
        changeOrigin: true,
        secure: false,
      },
      '/upload': {
        target: apiTarget,
        changeOrigin: true,
        secure: false,
      },
    },
  },
  plugins: [
    react(),
    !isSsrBuild && preloadLatinFont(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  // Only used by the prerender SSR build (P0-01): react-helmet-async ships as
  // CommonJS, so Node cannot import its named exports unless it is bundled.
  ssr: {
    noExternal: ["react-helmet-async"],
  },
  // Core Web Vitals / caching: framework libraries change far less often than
  // HamtoS code, so they ship as a separate vendor file. A content deploy then
  // only invalidates the app chunk and returning visitors keep the vendor file
  // in cache. Client build only; the prerender SSR build is left as is.
  build: isSsrBuild
    ? {}
    : {
        rollupOptions: {
          output: {
            manualChunks(id: string) {
              if (!id.includes("node_modules")) return undefined;
              if (/node_modules\/(react|react-dom|scheduler|react-router|react-router-dom|@remix-run)\//.test(id)) return "vendor-react";
              if (/node_modules\/(@reduxjs|redux|react-redux|immer|reselect|@tanstack|axios)\//.test(id)) return "vendor-data";
              return undefined;
            },
          },
        },
      },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  };
});
