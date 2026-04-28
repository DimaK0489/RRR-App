import { useState } from "react";
import styles from "./UserProfile.module.css";
import { CustomButton } from "../CustomButton/CustomButton";
import { UserInfo } from "./UserInfo/UserInfo";

export interface User {
  name: string;
  age: number;
  isActive: boolean;
}

export const UserProfile = () => {
  console.log("UserProfile rerender");

  const [user, setUser] = useState<User>({
    name: "Иван",
    age: 25,
    isActive: true,
  });
  const [count, setCount] = useState<number>(0);

  const handleChangeName = () => {
    setUser((prev) => ({ ...prev, name: "Dima" }));
  };

  const handleIncrease = () => {
    setUser((prev) => ({ ...prev, age: prev.age + 1 }));
  };

  const handleChangeActive = () => {
    setUser((prev) => ({ ...prev, isActive: !prev.isActive }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h3>User Profile</h3>
        <UserInfo data={user} />
        <div>
          <h4>Count: {count}</h4>
          <CustomButton
            name="+"
            handleClick={() => setCount((prev) => prev + 1)}
          />
        </div>

        <div className={styles.actions}>
          <CustomButton name="Change name" handleClick={handleChangeName} />
          <CustomButton name="Increase" handleClick={handleIncrease} />
          <CustomButton
            name="Switch activity"
            handleClick={handleChangeActive}
          />
        </div>
      </div>
    </div>
  );
};
