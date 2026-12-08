import { fileURLToPath } from "node:url";

import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  root: here("."),
  // The made-up notices in samples/ are served as they are, for when the
  // Django backend isn't running (and on GitHub Pages).
  publicDir: here("../../samples"),
  plugins: [react({ jsxRuntime: "classic" })],
  server: {
    proxy: {
      "/api/": "http://127.0.0.1:8000",
    },
  },
  build: {
    outDir: here("../dist-demo"),
    emptyOutDir: true,
  },
});
