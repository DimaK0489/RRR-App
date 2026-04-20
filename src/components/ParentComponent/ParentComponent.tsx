import { useState } from "react";
import styles from "./ParentComponent.module.css";
import { ChildComponent } from "./ChildComponent/ChildComponent";
import { SiblingComponent } from "./SiblingComponent/SiblingComponent";

export const ParentComponent = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncCount = () => setCount((prevCount) => prevCount + 1);
  const handleResetCount = () => setCount(0);
  const handleDecCount = () => setCount((prevCount) => prevCount - 1);
  const handleRandomCount = () => setCount(Math.floor(Math.random() * 10) + 1);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <p className={styles.title}>
          Counter: <span className={styles.countValue}>{count}</span>
        </p>
        <div className={styles.btnContainer}>
          <button
            className={`${styles.btn} ${styles.btnIncrease}`}
            onClick={handleIncCount}
          >
            Increase
          </button>
          <button
            className={styles.btn}
            disabled={count <= 0}
            onClick={handleDecCount}
          >
            Decrease
          </button>
          <button
            className={`${styles.btn} ${styles.btnReset}`}
            onClick={handleResetCount}
          >
            Reset
          </button>
          <button className={styles.btn} onClick={handleRandomCount}>
            Random value
          </button>
        </div>
        <ChildComponent currentCount={count} titleName="Dima" />
        <SiblingComponent />
      </div>
    </div>
  );
};
