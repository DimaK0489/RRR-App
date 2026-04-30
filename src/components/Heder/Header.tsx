import { useContext } from "react";
import styles from "./Header.module.css";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext, translations } from "../../context/LanguageContext";

export const Header = () => {
  const themeCtx = useContext(ThemeContext);
  const langCtx = useContext(LanguageContext);

  const currentLang = langCtx?.data || "en";
  const currentTheme = themeCtx?.theme || "light";

  return (
    <header className={styles.header} data-theme={currentTheme}>
      <h2 className={styles.title}>{translations[currentLang].welcome}</h2>
    </header>
  );
};
