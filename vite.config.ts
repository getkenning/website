import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const desktop = resolve(__dirname, "kenning/apps/desktop");

// Relative base so the built site works from any folder or static host.
// The hero embeds the desktop app's real windows (app/*.html), built from
// kenning/apps/desktop/ui (the kenning submodule) with the app's own
// dependencies.
export default defineConfig({
  base: "./",
  plugins: [react()],
  resolve: {
    alias: { "@tauri-apps/api": resolve(desktop, "node_modules/@tauri-apps/api") },
  },
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      output: {
        // Tauri's API and the shims get chunks of their own. In one chunk
        // with the app's shared code, that code would run before the shim
        // and find no Tauri to talk to.
        manualChunks(id) {
          if (id.includes("/@tauri-apps/api/")) return "tauri";
          if (id.endsWith("/src/app/mainShim.ts")) return "mainShim";
        },
      },
      input: {
        main: resolve(__dirname, "index.html"),
        badge: resolve(__dirname, "app/badge.html"),
        lookalike: resolve(__dirname, "app/lookalike.html"),
        window: resolve(__dirname, "app/main.html"),
      },
    },
  },
});
