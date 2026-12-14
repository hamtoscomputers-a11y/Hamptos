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
  // No manualChunks vendor split: the vendor-react/vendor-data split (PR 30)
  // made vendor-data evaluate before React was initialised in the browser
  // ("Cannot read properties of undefined (reading 'createContext')"), so the
  // app never mounted. Hotfix 14 Dec 2026: let Rollup choose the chunks.
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  };
});
