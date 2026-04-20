import style from "./ChildComponent.module.css";

interface Props {
  titleName: string;
  currentCount: number;
}

export const ChildComponent = ({ titleName, currentCount }: Props) => {
  return (
    <div className={style.container}>
      <p className={style.title}>
        Hello <span className={style.name}>{titleName}!</span>
      </p>
      <p className={style.count}>
        Current Count: <span style={{ color: "#dc3545" }}>{currentCount}</span>
      </p>
    </div>
  );
};
