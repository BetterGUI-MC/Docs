import { defineI18n } from "fumadocs-core/i18n";

// To add a locale, list it below and copy content/en to content/<locale>.
export const i18n = defineI18n({
  languages: ["en"],
  defaultLanguage: "en",
  hideLocale: "default-locale",
  parser: "dir",
});
