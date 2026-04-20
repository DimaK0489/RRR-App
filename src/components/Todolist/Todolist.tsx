import { useState } from "react";
import styles from "./Todolist.module.css";
import { CustomButton } from "../CustomButton/CustomButton";

export const Todolist = () => {
  const [tasks, setTasks] = useState<string[]>(["Buy bread", "Learn react"]);

  const handleAddTask = () => {
    const randomTasks = ["Go to the gym", "Buy ags", "Read book"];
    const randomIndex = Math.floor(Math.random() * randomTasks.length);
    const newTask = randomTasks[randomIndex];
    setTasks((prevTask) => [...prevTask, newTask]);
  };
  const handleDeleteTask = () => {
    setTasks((prev) => prev.slice(0, -1));
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h3 className={styles.title}>Todolist</h3>
        <ul className={styles.lists}>
          {tasks.map((t, index) => (
            <li key={index} className={styles.task}>
              {t}
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <CustomButton name="Add Task" handleClick={handleAddTask} />
          <CustomButton name="Delete" handleClick={handleDeleteTask} />
        </div>
      </div>
    </div>
  );
};
