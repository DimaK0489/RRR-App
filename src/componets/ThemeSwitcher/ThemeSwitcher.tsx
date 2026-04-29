import { useTheme } from "../../context/ThemeContext";
import { Toggle } from "../Toggle/Toggle";

export const ThemeSwitcher = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
      <span>{theme === "dark" ? "Dark Mode" : "Light Mode"}</span>
      <Toggle value={theme === "dark"} onChange={toggleTheme} />
    </div>
  );
};
