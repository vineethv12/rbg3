// ── LOCAL DEVELOPMENT vite config (XAMPP) ────────────────────────────────────
// Copy this file to:  vite.config.js  (overwrite the existing one)
// Make sure your project folder inside htdocs is named: rabbi-global-academy
//   i.e.  C:\xampp\htdocs\rabbi-global-academy\
// ─────────────────────────────────────────────────────────────────────────────

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(process.cwd(), "src"),
    },
  },
  server: {
    port: 5000,
    proxy: {
      "/api": {
        target: "http://localhost/rabbi-global-academy/public",
        changeOrigin: true,
      },
      "/uploads": {
        target: "http://localhost/rabbi-global-academy/public",
        changeOrigin: true,
      },
    },
  },
});
