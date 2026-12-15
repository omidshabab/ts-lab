import { HugeiconsIcon } from "@hugeicons/react";
import { Github01Icon } from "@hugeicons/core-free-icons";
import { i18n } from "@/lib/i18n";
import { uiTranslations } from "fumadocs-ui/i18n";
import { fa } from "@fumadocs/language/fa";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";

export const translations = i18n
  .translations()
  .extend(uiTranslations())
  .preset("fa", fa());

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: "TS — LAB",
    },
    links: [
      {
        type: "icon",
        label: "GitHub",
        text: "GitHub",
        url: "https://github.com/omidshabab/ts-lab",
        icon: <HugeiconsIcon icon={Github01Icon} size={18} strokeWidth={1.6} />,
      },
    ],
    // English has no content yet, so the fa/en switch stays hidden.
    slots: { languageSelect: false },
    // No search on GitHub Pages: static hosting has no /api/search endpoint.
    searchToggle: { enabled: false },
  };
}
