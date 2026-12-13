import { defineI18n } from "fumadocs-core/i18n";

export const i18n = defineI18n({
  defaultLanguage: "fa",
  languages: ["fa", "en"],
  // fa is served at `/`, en would be served at `/en/...`
  hideLocale: "default-locale",
  // no English content yet: missing translations 404 instead of leaking Persian
  fallbackLanguage: null,
});
