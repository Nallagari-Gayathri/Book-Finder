import React from "react";

export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form
      className="search-form"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <input
        aria-label="Search book title"
        placeholder="Search books by title (e.g. Pride and Prejudice)"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <button type="submit" aria-label="Search">Search</button>
    </form>
  );
}
