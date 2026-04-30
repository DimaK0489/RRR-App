import { useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "../context/LanguageContext";

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<Language>("en");

  const toggleLanguage = () => {
    setData((prev) => (prev === "en" ? "ru" : "en"));
  };
  return (
    <LanguageContext value={{ data, toggleLanguage }}>
      {children}
    </LanguageContext>
  );
};
