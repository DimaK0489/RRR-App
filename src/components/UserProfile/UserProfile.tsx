import { useContext } from "react";
import styles from "./UserProfile.module.css";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext, translations } from "../../context/LanguageContext";

export const UserProfile = () => {
  const themeCtx = useContext(ThemeContext);
  const langCtx = useContext(LanguageContext);

  const currentTheme = themeCtx?.theme || "light";
  const currentLang = langCtx?.data || "en";

  return (
    <div className={styles.container} data-theme={currentTheme}>
      <p className={styles.text}>{translations[currentLang].profile}</p>
    </div>
  );
};
