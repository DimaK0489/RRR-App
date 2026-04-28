import { useCallback, useState } from "react";
import styles from "./ShoppingCart.module.css";
import { CardItem } from "./CardItem/CardItem";
import { CustomButton } from "../CustomButton/CustomButton";

export interface CartItem {
  id: number;
  title: string;
  count: number;
}

export const ShoppingCart = () => {
  console.log("ShoppingCart render");

  const defaultState: CartItem[] = [
    { id: 1, title: "T-Shirt", count: 1 },
    { id: 2, title: "Trousers", count: 2 },
  ];
  const [cart, setCart] = useState<CartItem[]>(defaultState);

  const handleIncrease = useCallback((id: number) => {
    setCart((prevCart) =>
      prevCart.map((el) =>
        el.id === id ? { ...el, count: el.count + 1 } : el,
      ),
    );
  }, []);

  const handleRemove = useCallback((id: number) => {
    setCart((prevCart) => prevCart.filter((el) => el.id !== id));
  }, []);

  const handleClear = () => setCart([]);

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Shopping basket</h3>
      <ul className={styles.lists}>
        {cart.map((el) => (
          <CardItem
            key={el.id}
            item={el}
            onIncrease={handleIncrease}
            onRemove={handleRemove}
          />
        ))}
      </ul>
      <CustomButton
        className={styles.centerBtn}
        name="Clear basket"
        handleClick={handleClear}
      />
    </div>
  );
};
