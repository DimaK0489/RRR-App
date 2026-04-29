import "./App.css";
import { Toggle } from "./componets/Toggle/Toggle";
import { ThemeProvider, useTheme } from "./context/ThemeContext";

const AppContent = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className={`container ${theme}`}>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h2 style={{ marginBottom: "20px" }}>
          {theme === "dark" ? "Dark Mode" : "Light Mode"}
        </h2>
        <Toggle value={theme === "dark"} onChange={toggleTheme} />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
