import React from "react";
import styles from "./ItemsList.module.css";
import type { User } from "../../types";

interface Props {
  itemsList: User[];
}

export const ItemsList = React.memo(({ itemsList }: Props) => {
  console.log("ItemsList rerender");

  return (
    <div className={styles.container}>
      <ul className={styles.list}>
        {itemsList.map((el) => (
          <li key={el.id} className={styles.item}>
            <span className={styles.title}>Name:</span> {el.name}{" "}
            <span className={styles.title}>City:</span> {el.city}
          </li>
        ))}
      </ul>
    </div>
  );
});
