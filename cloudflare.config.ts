import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "about",
    compatibilityDate: "2026-12-01",
    domains: ["yumazak.dev"],
    assets: {
      notFoundHandling: "404-page",
    },
  },
});
