import styles from "./CustomButton.module.css";

interface Props {
  name: string;
  handleClick: () => void;
  className?: string;
}

export const CustomButton = ({ name, handleClick, className }: Props) => {
  return (
    <button
      className={`${styles.btn} ${className}`}
      onClick={() => handleClick()}
    >
      {name}
    </button>
  );
};
