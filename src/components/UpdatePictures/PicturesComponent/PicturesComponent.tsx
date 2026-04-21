import styles from "./PicturesComponent.module.css";

interface Props {
  data: string[];
}

export const PicturesComponent = ({ data }: Props) => {
  return (
    <div className={styles.imgGrid}>
      {data.map((item, index) => (
        <div key={index} className={styles.imgCard}>
          <img
            className={styles.img}
            key={index}
            src={item}
            alt="Dog"
            loading="lazy"
          />
        </div>
      ))}
    </div>
  );
};
