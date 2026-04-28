import type { CartItem } from "../ShoppingCart";
import { CustomButton } from "../../CustomButton/CustomButton";
import styles from "./CardItem.module.css";
import React from "react";

interface Props {
  item: CartItem;
  onIncrease: (id: number) => void;
  onRemove: (id: number) => void;
}

export const CardItem = React.memo(({ item, onIncrease, onRemove }: Props) => {
  console.log("CardItem render", item.title);

  return (
    <div className={styles.container}>
      <li className={styles.item} key={item.id}>
        {item.title} - <span>(Amount: {item.count})</span>
      </li>
      <div className={styles.actions}>
        <CustomButton
          className={styles.btn}
          name={"+1"}
          handleClick={() => onIncrease(item.id)}
        />
        <CustomButton
          className={styles.btn}
          name={"Delete"}
          handleClick={() => onRemove(item.id)}
        />
      </div>
    </div>
  );
});
