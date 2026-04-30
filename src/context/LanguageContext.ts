import { createContext } from "react";

export type Language = "en" | "ru" | "de" | "es";

interface LanguageType {
  data: Language;
  toggleLanguage: () => void;
}

export const LanguageContext = createContext<LanguageType | undefined>(
  undefined,
);
