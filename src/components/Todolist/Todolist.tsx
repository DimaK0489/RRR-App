import { useCallback, useState } from "react";
import { CustomButton } from "../CustomButton/CustomButton";
import { TaskItem } from "./TaskItem/TaskItem";
import styles from "./Todolist.module.css";

export const Todolist = () => {
  console.log("Todolist render");

  const [tasks, setTasks] = useState<string[]>(["Buy bread", "Learn react"]);

  const handleAddTask = useCallback(() => {
    const randomTasks = ["Go to the gym", "Buy ags", "Read book"];
    const randomIndex = Math.floor(Math.random() * randomTasks.length);
    const newTask = randomTasks[randomIndex];
    setTasks((prevTask) => [...prevTask, newTask]);
  }, []);

  const handleDeleteTask = useCallback(() => {
    setTasks((prev) => prev.slice(0, -1));
  }, []);

  const renderTasks = tasks.map((task, index) => (
    <TaskItem key={index} data={task} />
  ));

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h3 className={styles.title}>Todolist</h3>
        {renderTasks}
        <div className={styles.actions}>
          <CustomButton name="Add Task" handleClick={handleAddTask} />
          <CustomButton name="Delete" handleClick={handleDeleteTask} />
        </div>
      </div>
    </div>
  );
};
