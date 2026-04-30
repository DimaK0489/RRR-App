import { useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "../context/LanguageContext";

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<Language>("en");
  const allLanguage: Language[] = ["en", "ru", "de", "es"];

  const toggleLanguage = () => {
    setData((prev) => {
      const currentIndex = allLanguage.indexOf(prev);
      const nextIndex = (currentIndex + 1) % allLanguage.length;
      const nextLang = allLanguage[nextIndex];
      return nextLang;
    });
  };
  return (
    <LanguageContext value={{ data, toggleLanguage }}>
      {children}
    </LanguageContext>
  );
};
