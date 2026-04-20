import { useState } from "react";
import style from "./SiblingComponent.module.css";

export const SiblingComponent = () => {
  const [text, setText] = useState<string>("This text can be changed.");

  const handleChangeText = () => setText("Redev");

  return (
    <div className={style.container}>
      <h3 className={style.title}>Additional child component</h3>
      <p className={style.desc}>
        Current text: <span className={style.text}>{text}</span>
      </p>
      <button className={style.btn} onClick={handleChangeText}>
        Change Text
      </button>
      <button
        style={{ marginLeft: "20px" }}
        className={style.btn}
        onClick={() => setText("")}
      >
        Reset
      </button>
    </div>
  );
};
