import { useContext } from "react";
import styles from "./Header.module.css";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";

const translations = {
  en: {
    welcome: "Welcome",
    profile: "Your profile",
  },
  ru: {
    welcome: "Добро пожаловать",
    profile: "Твой профиль",
  },
  de: {
    welcom: "Willkommen",
    profile: "Ihr Profil",
  },
  es: {
    welcome: "Bienvenido",
    profile: "Tu perfil",
  },
};

export const Header = () => {
  const themeCtx = useContext(ThemeContext);
  const langCtx = useContext(LanguageContext);

  const currentLang = langCtx?.data || "en";

  const currentTheme = themeCtx?.theme || "light";

  return (
    <header className={styles.header} data-theme={currentTheme}>
      <h2 className={styles.title}>{translations[currentLang].profile}</h2>
    </header>
  );
};
