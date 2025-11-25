import useDebounce from "@/hooks/useDebounce";
import { Search } from "lucide-react";
import React, { useState, type ChangeEvent } from "react";

interface SearchProps {
  query: string;
  setQuery: (value: string) => void;
  onClick?: () => void;
  placeholder?: string;
}

const SearchText: React.FC<SearchProps> = ({ query, setQuery, onClick, placeholder }) => {
  const [searchTerm, setSearchTerm] = useState<string>(query);

  useDebounce(
    () => {
      setQuery(searchTerm);
    },
    800,
    [searchTerm]
  );

  return (
    <div className="flex flex-1 text-black gap-2 bg-[var(--color-search-bg)] items-center rounded-md p-3" onClick={onClick}>
      <Search size={30} className="text-[var(--color-text-secondary)]" />
      <input
        id="search"
        name="search"
        type="text"
        value={searchTerm}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearchTerm(e.target.value)
        }
        placeholder={placeholder || "Search..."}
        className="outline-none py-1 placeholder:text-[#0000004D] w-full"
      />
    </div>
  );
};

export default SearchText;
