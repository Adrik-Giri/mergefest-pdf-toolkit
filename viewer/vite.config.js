import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// The library build has to work in Omniport, which is on React 16.8 (no
// react/jsx-runtime yet) and webpack 4 (no syntax newer than ES2019).
export default defineConfig({
  plugins: [react({ jsxRuntime: "classic" })],
  build: {
    target: "es2019",
    lib: {
      entry: "src/index.js",
      formats: ["es", "cjs"],
      fileName: (format) => `pdf-toolkit-viewer.${format === "es" ? "js" : "cjs"}`,
      cssFileName: "pdf-toolkit-viewer",
    },
    rolldownOptions: {
      external: ["react", "react-dom", "pdfjs-dist"],
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["test/setup.js"],
  },
});
