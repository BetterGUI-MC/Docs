// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { satteri } from "@astrojs/markdown-satteri";
import press from "@fumapress/astro";
import { remarkDirectiveAdmonition } from "@fumadocs/satteri/remark-directive-admonition";

export default defineConfig({
  site: "https://bettergui-mc.github.io",
  base: "/Docs",
  trailingSlash: "never",
  build: {
    format: "file",
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  markdown: {
    processor: satteri({ features: { directive: true } }),
  },
  integrations: [
    press({
      collections: { docs: { dir: "content" } },
      components: "./src/components/mdx.tsx",
      mdastPlugins: [
        remarkDirectiveAdmonition({
          types: {
            note: "info",
            tip: "idea",
            info: "info",
            warn: "warn",
            warning: "warn",
            danger: "error",
            success: "success",
          },
        }),
      ],
      lastModified: true,
      includeProcessedMarkdown: true,
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
