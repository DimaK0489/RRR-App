import { useContext } from "react";
import styles from "./ControlsPanel.module.css";
import { ThemeContext } from "../../context/ThemeContext";
import { LanguageContext } from "../../context/LanguageContext";

export const ControlsPanel = () => {
  const themeCtx = useContext(ThemeContext);
  const langCtx = useContext(LanguageContext);
  return (
    <div className={styles.container}>
      <button className={styles.btn} onClick={themeCtx?.toggleTheme}>
        Theme ~~ {themeCtx?.theme}
      </button>
      <button className={styles.btn} onClick={langCtx?.toggleLanguage}>
        Language ~~ {langCtx?.data}
      </button>
    </div>
  );
};
