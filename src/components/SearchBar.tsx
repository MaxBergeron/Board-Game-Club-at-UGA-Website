"use client";

import styles from "./searchbar.module.css";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  className?: string;
};

export default function SearchBar({
  value,
  onChange,
  placeholder,
  label,
  className,
}: SearchBarProps) {
  return (
    <form
      className={`${styles.searchForm}${className ? ` ${className}` : ""}`}
      onSubmit={(event) => event.preventDefault()}
      role="search"
    >
      <input
        className={styles.searchInput}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
      />
      <button className={styles.searchButton} type="submit">Search</button>
    </form>
  );
}
