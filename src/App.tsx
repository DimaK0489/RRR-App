import { useCallback, useEffect, useMemo, useState } from "react";
import "./App.css";
import { CustomButton } from "./componets/CustomButton/CustomButton";
import { ItemsList } from "./componets/ItemsList/ItemsList";
import { SearchInput } from "./componets/SearchInput/SearchInput";
import type { User } from "./types";
import { withRenderTracker } from "./hoc/withRenderTracker";

const ItemListWithTracker = withRenderTracker(ItemsList);

const App = () => {
  const [count, setCount] = useState<number>(0);
  const [search, setSearch] = useState<string>("");
  const [items, setItems] = useState<User[]>([]);

  useEffect(() => {
    fetch("/public/usersList.json")
      .then((res) => res.json())
      .then((data) => setItems(data));
  }, []);

  const handleChangeSearch = useCallback((value: string) => {
    setSearch(value);
  }, []);

  const handleCount = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  const filterUsers = useMemo(() => {
    console.log("Filtered list");

    return items.filter((el) =>
      el.name.toLowerCase().includes(search.toLowerCase()),
    );
  }, [items, search]);

  return (
    <div className="container">
      <h1 className="title">Optimization Task_1</h1>
      <div className="content">
        <CustomButton
          countValue={count}
          increaseCount={handleCount}
          title="Increase"
        />
        <SearchInput onChange={handleChangeSearch} />
        <ItemListWithTracker itemsList={filterUsers} />
      </div>
    </div>
  );
};

export default App;
