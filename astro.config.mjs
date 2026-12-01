import { defineConfig } from "astro/config";

// Site statique : chaque page devient un fichier HTML publie par Vercel.
export default defineConfig({
  site: "https://bribri-wine.vercel.app",
  trailingSlash: "ignore",
});
