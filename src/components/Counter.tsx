import styles from "./Counter.module.css";

interface Props {
  count: number;
  handleClick: () => void;
  handleReset: () => void;
}

export const Counter = ({ count, handleClick, handleReset }: Props) => {
  return (
    <div className={styles.counter}>
      <p className={styles.display}>
        Counter: <span className={styles.item}>{count}</span>
      </p>
      <button className={styles.btnAdd} onClick={handleClick}>
        Add
      </button>
      <button className={styles.btnReset} onClick={handleReset}>
        Reset
      </button>
    </div>
  );
};
