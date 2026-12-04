// VitePress served the addon index at /addon/. Astro writes addon.html, so also
// write addon/index.html to keep the old URL working.
// shortcut: both URLs serve the same page, canonical points to /addon.
import { copyFileSync, mkdirSync } from "node:fs";

mkdirSync("dist/addon", { recursive: true });
copyFileSync("dist/addon.html", "dist/addon/index.html");
