import type { ChangeEvent } from "react";
import React, { useState } from "react";
import styles from "./SearchInput.module.css";

interface Props {
  onChange: (value: string) => void;
}

export const SearchInput = React.memo(({ onChange }: Props) => {
  console.log("SearchInput rendered");

  const [searchValue, setSearchValue] = useState<string>("");

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
    setSearchValue(e.target.value);
  };

  return (
    <div className={styles.container}>
      <input
        className={styles.input}
        placeholder="Search..."
        type="text"
        value={searchValue}
        onChange={handleChange}
        onBlur={() => setSearchValue("")}
      />
    </div>
  );
});
