import { useState, type ChangeEvent } from "react";
import "./App.css";
import { Counter } from "./components/Counter";
import { DisplayText } from "./components/DisplayText";
import { CustomInput } from "./components/CustomInput";
import { ChangeColor } from "./components/ChangeColor";

const App = () => {
  const [count, setCount] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [text, setText] = useState<string>("");
  const [indexColor, setIndexColor] = useState<number>(0);

  const colors = ["black", "red", "blue", "green", "orange", "purple"];

  const btnClick = () => setCount((prevCount) => prevCount + 1);
  const resetCount = () => setCount(0);
  const handleVisible = () => setIsVisible((prevState) => !prevState);
  const handleChangeText = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };
  const resetText = () => setText("");
  const handleChangeColor = () =>
    setIndexColor((prevColor) => (prevColor + 1) % colors.length);

  return (
    <div className="container">
      <h1 className="title">Test State</h1>
      <div className="content">
        <Counter
          count={count}
          handleClick={btnClick}
          handleReset={resetCount}
        />
      </div>
      <div className="content">
        <DisplayText flag={isVisible} handleClick={handleVisible} />
      </div>
      <div className="content">
        <CustomInput
          item={text}
          handleChange={handleChangeText}
          onBlurClick={resetText}
        />
      </div>
      <div className="content">
        <ChangeColor
          color={colors[indexColor]}
          onChangeColor={handleChangeColor}
        />
      </div>
    </div>
  );
};

export default App;
