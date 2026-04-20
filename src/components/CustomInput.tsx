import style from "./CustomInput.module.css";

interface Props {
  item: string;
  handleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlurClick: () => void;
}

export const CustomInput = ({ item, handleChange, onBlurClick }: Props) => {
  return (
    <div className={style.container}>
      <input
        type="text"
        className={style.inputField}
        value={item}
        onChange={handleChange}
        onBlur={onBlurClick}
        placeholder="Enter text"
      />
      <p className={style.text}>
        Display: <span className={style.inputText}>{item}</span>
      </p>
    </div>
  );
};
