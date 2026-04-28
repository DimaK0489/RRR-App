import React from "react";
import type { User } from "../UserProfile";

interface Props {
  data: User;
}

export const UserInfo = React.memo(({ data }: Props) => {
  console.log("UserInfo rerender");

  return (
    <div>
      <p>Name: {data.name}</p>
      <p>Age: {data.age}</p>
      <p>Active: {data.isActive ? "Yes" : "No"}</p>
    </div>
  );
});
