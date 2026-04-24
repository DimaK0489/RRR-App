import type { User } from "../types/types";
import styles from "./List.module.css";

interface Props {
  items: User[];
  updateUser: (id: number) => void;
}

export const List = ({ items, updateUser }: Props) => {
  return (
    <>
      <ul className={styles.list}>
        {items.map((el) => (
          <li className={styles.item} key={el.id}>
            {el.name} ~~ {el.age} ~~ {el.isMan ? "Man" : "Woman"}
            <button className={styles.btn} onClick={() => updateUser(el.id)}>
              Add
            </button>
          </li>
        ))}
      </ul>
    </>
  );
};
