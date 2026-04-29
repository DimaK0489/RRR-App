import styles from "./Toggle.module.css";

interface Props {
  value: boolean;
  onChange: () => void;
}

export const Toggle = ({ value, onChange }: Props) => {
  return (
    <label className={styles.switch}>
      <input
        type="checkbox"
        className={styles.input}
        checked={value}
        onChange={onChange}
      />
      <span className={styles.slider}>
        <span className={styles.icon}>{value ? "🌙" : "☀️"}</span>
      </span>
    </label>
  );
};
