import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Builds the Kova case-study demos as an ES module that site/work/kova.html loads. The site itself stays static.
export default defineConfig({
  base: "./",
  plugins: [react()],
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: {
    outDir: "site/assets/kova-demos",
    emptyOutDir: true,
    cssCodeSplit: false,
    lib: { entry: "src/kova/main.jsx", formats: ["es"], fileName: () => "kova-demos.js" },
  },
});
