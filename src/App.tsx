import "./App.css";
import { AddItem } from "./components/AddItem";
import { Count } from "./components/Count";
import { DisplayName } from "./components/DisplayName";
import { Status } from "./components/Status";
import { Todolist } from "./components/TodoList";
import { Users } from "./components/Users";

const App = () => {
  const userData = { name: "Dima", age: 37, isMan: true };
  const todoListData = [
    { id: 1, title: "React" },
    { id: 2, title: "Angular" },
    { id: 3, title: "Vue" },
  ];
  const handlerButtonClick = (item: string) => alert(`Hello, ${item}`);
  return (
    <div className="container">
      <h1 className="title">Test Props</h1>
      <div className="content">
        <Count score={100500} />
        <DisplayName title="User_Name: Dima" />
        <Status isOnline={false} />
        <Users user={userData} />
        <Todolist list={todoListData} />
        <AddItem handleCall={handlerButtonClick} />
      </div>
    </div>
  );
};

export default App;
