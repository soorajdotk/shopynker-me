import useDebounce from "@/hooks/useDebounce";
import { Search } from "lucide-react";
import React, { useState, type ChangeEvent } from "react";

interface SearchProps {
  query: string;
  setQuery: (value: string) => void;
}

const SearchText: React.FC<SearchProps> = ({ query, setQuery }) => {
  const [searchTerm, setSearchTerm] = useState<string>(query);

  useDebounce(
    () => {
      setQuery(searchTerm);
    },
    500,
    [searchTerm]
  );

  return (
    <div className="flex gap-3 ">
      <Search />
      <input
        id="search"
        name="search"
        type="text"
        value={searchTerm}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearchTerm(e.target.value)
        }
        placeholder="Search"
        className="outline-none"
      />
    </div>
  );
};

export default SearchText;
