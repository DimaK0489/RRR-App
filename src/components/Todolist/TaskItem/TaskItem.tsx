import React from "react";

interface Props {
  data: string;
}

export const TaskItem = React.memo(({ data }: Props) => {
  console.log("TaskItem render", data);
  return (
    <ul>
      <li>{data}</li>
    </ul>
  );
});
