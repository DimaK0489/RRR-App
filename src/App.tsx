import { useEffect, useState, type ChangeEvent } from "react";
import "./App.css";
import { UpdatePictures } from "./components/UpdatePictures/UpdatePictures";
import { Loading } from "./components/Loading/Loading";

const App = () => {
  const [count, setCount] = useState<number>(3);
  const [data, setData] = useState<string[]>([]);
  const [updateCount, setUpdateCount] = useState<number>(0);
  const [inputValue, setInputValue] = useState<number>(count);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    fetch(`https://dog.ceo/api/breeds/image/random/${count}`)
      .then((res) => res.json())
      .then((data) => {
        setData(data.message ?? []);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, [count]);

  const handleUpdate = () => {
    setCount(inputValue);
    setUpdateCount((prev) => prev + 1);
  };

  const handleSelectPicture = (e: ChangeEvent<HTMLInputElement>) => {
    setInputValue(Number(e.target.value));
  };

  return (
    <div className="app">
      <div className="appContainer">
        <h2 className="appTitle">Task: dog gallery</h2>
        {isLoading ? (
          <Loading />
        ) : (
          <UpdatePictures
            count={updateCount}
            pictures={data}
            selectCount={inputValue}
            updatePicture={handleUpdate}
            selectPicture={handleSelectPicture}
          />
        )}
      </div>
    </div>
  );
};

export default App;
