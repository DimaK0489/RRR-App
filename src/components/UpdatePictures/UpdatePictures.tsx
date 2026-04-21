import type { ChangeEvent } from "react";
import styles from "./UpdatePictures.module.css";
import { PicturesComponent } from "./PicturesComponent/PicturesComponent";

interface Props {
  count: number;
  pictures: Array<string>;
  selectCount: number;
  updatePicture: () => void;
  selectPicture: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const UpdatePictures = ({
  count,
  selectCount,
  updatePicture,
  pictures,
  selectPicture,
}: Props) => {
  return (
    <div className={styles.picture}>
      <h3 className={styles.title}>
        Картинки обновлены <strong>{count}</strong> раз(а)
      </h3>
      <div className={styles.settings}>
        <label htmlFor="input" className={styles.label}>
          Показать
        </label>
        <input
          className={styles.input}
          type="number"
          value={selectCount}
          min={1}
          max={50}
          onChange={selectPicture}
        />
        <button className={styles.btn} onClick={updatePicture}>
          Обновить
        </button>
      </div>
      <PicturesComponent data={pictures} />
    </div>
  );
};
