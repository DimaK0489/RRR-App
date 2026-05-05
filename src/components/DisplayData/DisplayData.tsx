import type { InputForm } from "../form/RegistrationForm";
import styles from "./DisplayData.module.css";

interface Props {
  data: null | InputForm;
  onClose: () => void;
}

export const DisplayData = ({ data, onClose }: Props) => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Data registration Success</h2>
        <p className={styles.text}>{JSON.stringify(data, null, 2)}</p>
        <button className={styles.btn} onClick={() => onClose()}>
          Close
        </button>
      </div>
    </div>
  );
};
