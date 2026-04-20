import style from "./DisplayText.module.css";

interface Props {
  handleClick: () => void;
  flag: boolean;
}

export const DisplayText = ({ handleClick, flag }: Props) => {
  return (
    <div className={style.container}>
      {flag && (
        <div className={style.content}>
          <p className={style.text}>Display text</p>
        </div>
      )}
      <button className={style.btn} onClick={handleClick}>
        {flag ? "Display none" : "Show text"}
      </button>
    </div>
  );
};
