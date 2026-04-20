import style from "./App.module.css";
import { ParentComponent } from "./components/ParentComponent/ParentComponent";

const App = () => {
  return (
    <div className={style.appContainer}>
      <h1 className={style.appTitle}>
        Practice work with props and state React
      </h1>
      <div className={style.appWrapper}>
        <ParentComponent />
      </div>
    </div>
  );
};

export default App;
