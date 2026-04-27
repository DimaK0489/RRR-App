import { useRef, useState } from "react";
import "./App.css";
import { List } from "./components/List";
import type { User } from "./types/types";

const data: User[] = [
  { id: 1, name: "Dima", age: 30, isMan: true },
  { id: 2, name: "Nika", age: 54, isMan: false },
  { id: 3, name: "Olga", age: 21, isMan: false },
  { id: 4, name: "Alex", age: 10, isMan: true },
];

const App = () => {
  const [state, setState] = useState<User[]>(data);
  const inputRef = useRef<HTMLInputElement>(null);
  const [inputValue, setInputValue] = useState<string>("");

  const handleFocus = () => {
    inputRef.current?.focus();
  };

  const handleUpdateItem = (id: number) => {
    const updateState = state.map((item) => {
      if (item.id === id) {
        return { ...item, name: `!!! ${item.name}` };
      }
      return item;
    });
    setState(updateState);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const newUser = {
        id: Date.now(),
        name: inputValue,
        age: 123,
        isMan: false,
      };
      setState([...state, newUser]);
      setInputValue("");
    }
  };

  return (
    <div className="container">
      <div className="ref">
        <input
          type="text"
          ref={inputRef}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter name"
        />
        <button style={{ padding: "5px" }} onClick={handleFocus}>
          Focus
        </button>
      </div>
      <List items={state} updateUser={handleUpdateItem} />
    </div>
  );
};

export default App;
