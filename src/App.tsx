import "./App.css";
import { ControlsPanel } from "./components/ControlsPanel/ControlsPanel";
import { Header } from "./components/Heder/Header";
import { UserProfile } from "./components/UserProfile/UserProfile";
import { LanguageProvider } from "./provider/LanguageProvider";
import { ThemeProvider } from "./provider/ThemeProvider";

const App = () => {
  return (
    <div className="container">
      <ThemeProvider>
        <LanguageProvider>
          <Header />
          <UserProfile />
          <ControlsPanel />
        </LanguageProvider>
      </ThemeProvider>
    </div>
  );
};

export default App;
