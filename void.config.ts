import { defineConfig } from "void/config";

const description =
  "山崎悠雅（yumazak）のポートフォリオ。エンジニアリングマネージャー / ソフトウェアエンジニア。";

export default defineConfig({
  output: "static",
  head: {
    title: "Yuma Yamazaki",
    htmlAttrs: { lang: "ja" },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "description", content: description },
      { name: "color-scheme", content: "light dark" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: "Yuma Yamazaki" },
      { property: "og:description", content: description },
    ],
    link: [
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      { rel: "alternate", type: "text/markdown", href: "https://yumazak.dev/about.md" },
      { rel: "alternate", type: "text/plain", href: "/llms.txt" },
    ],
  },
});
