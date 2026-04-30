import { createContext } from "react";

export type Language = "en" | "ru" | "de" | "es";

interface LanguageType {
  data: Language;
  toggleLanguage: () => void;
}

export const translations = {
  en: {
    welcome: "Welcome",
    profile: "Your profile",
  },
  ru: {
    welcome: "Добро пожаловать",
    profile: "Твой профиль",
  },
  de: {
    welcome: "Willkommen",
    profile: "Ihr Profil",
  },
  es: {
    welcome: "Bienvenido",
    profile: "Tu perfil",
  },
} as const;

export const LanguageContext = createContext<LanguageType | undefined>(
  undefined,
);
