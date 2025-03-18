import { create } from "zustand";


const languages = ["sv", "en"] as const;
type Language = typeof languages[number];

type LanguageStore = {
  language: Language;
  updateLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: 'sv',
  updateLanguage: (language) => set(() => ({language})),
  toggleLanguage: () => set((state) => ({
    language: state.language === 'sv' ? 'en' : 'sv'
  }))
}))