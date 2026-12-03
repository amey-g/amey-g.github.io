// @ts-check
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.ameygupta.tech",
  // projects.html instead of projects/index.html, so GitHub Pages serves /projects without a trailing-slash redirect
  build: { format: "file" },
  trailingSlash: "never",
});
