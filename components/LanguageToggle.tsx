"use client";

import { useLanguageStore } from "@/store/store";

export default function LanguageToggle() {
  const language = useLanguageStore((state) => state.language);
  const languageToggle = useLanguageStore((state) => state.toggleLanguage);

  return (
    <div className="lang-toggle">
      <a
        style={{ cursor: "pointer", userSelect: "none" }}
        onClick={languageToggle}
      >
        {language === "sv" ? "English" : "Svenska"}
      </a>
    </div>
  );
}
