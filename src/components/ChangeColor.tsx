import style from "./ChangeColor.module.css";

interface Props {
  color: string;
  onChangeColor: () => void;
}

export const ChangeColor = ({ color, onChangeColor }: Props) => {
  return (
    <div className={style.container}>
      <p className={style.text} style={{ color: color }}>
        This text maybe change color
      </p>
      <button className={style.btn} onClick={onChangeColor}>
        Change
      </button>
    </div>
  );
};
