import "./App.css";
import { RegistrationForm } from "./components/form/RegistrationForm";

const App = () => {
  return (
    <div className="container">
      <h1 className="title">Form and Formik</h1>
      <div className="content">
        <RegistrationForm />
      </div>
    </div>
  );
};

export default App;
