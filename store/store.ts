import { ReactElement } from "react";
import { create } from "zustand";

const languages = ["sv", "en"] as const;
export type Language = typeof languages[number];

type LanguageStore = {
  language: Language;
  updateLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

export const useLanguageStore = create<LanguageStore>((set) => ({
  language: 'en',
  updateLanguage: (language) => set(() => ({ language })),
  toggleLanguage: () => set((state) => ({
    language: state.language === 'sv' ? 'en' : 'sv'
  }))
}))

type ModalStore = {
  content: ReactElement | null;
  updateContent: (content: ReactElement | null) => void;
  closeModal: () => void;
}

export const useModalStore = create<ModalStore>((set) => ({
  content: null,
  updateContent: (content: ReactElement | null) => set(() => ({ content })),
  closeModal: () => set(() => ({ content: null }))
}))
