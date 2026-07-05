import { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState("");

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const newValue = e.target.value;
    setValue(newValue);
    onSearch(newValue);
  }

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Rechercher une question..."
        value={value}
        onChange={handleChange}
      />
    </div>
  );
}

export default SearchBar;