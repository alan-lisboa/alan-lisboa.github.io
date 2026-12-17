import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { port: 8080 },
  // O GitHub Pages publica a pasta docs
  build: { outDir: "docs", emptyOutDir: true, copyPublicDir: !isSsrBuild },
}));
