import { useState } from "react";
import styles from "./UserProfile.module.css";
import { CustomButton } from "../CustomButton/CustomButton";

export const UserProfile = () => {
  const [user, setUser] = useState({
    name: "Иван",
    age: 25,
    isActive: true,
  });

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
        <div className={styles.info}>
          <p>Name: {user.name}</p>
          <p>Age: {user.age}</p>
          <p>Active: {user.isActive ? "Yes" : "No"}</p>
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
