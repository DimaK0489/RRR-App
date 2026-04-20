import "./App.css";
import { ShoppingCart } from "./components/ShopingCart/ShoppingCart";
import { Todolist } from "./components/Todolist/Todolist";
import { UserProfile } from "./components/UserProfile/UserProfile";

const App = () => {
  return (
    <div className="appContainer">
      <h1 className="title">Practicing useState with different data types</h1>
      <div className="appContent">
        <UserProfile />
        <Todolist />
        <ShoppingCart />
      </div>
    </div>
  );
};

export default App;
