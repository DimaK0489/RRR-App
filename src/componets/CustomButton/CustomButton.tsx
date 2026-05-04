import React from "react";
import styles from "./CustomButton.module.css";

interface Props {
  countValue: number;
  title: string;
  increaseCount: () => void;
}

export const CustomButton = React.memo(
  ({ title, countValue, increaseCount }: Props) => {
    console.log("CustomButton rerender");

    return (
      <div className={styles.container}>
        <h3 className={styles.count}>Count: {countValue}</h3>
        <button className={styles.btn} onClick={() => increaseCount()}>
          {title}
        </button>
      </div>
    );
  },
);
