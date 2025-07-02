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
    <div className="flex gap-2 bg-[#f4f4f4] items-center rounded-md py-1 px-3">
      <Search className="w-4" />
      <input
        id="search"
        name="search"
        type="text"
        value={searchTerm}
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          setSearchTerm(e.target.value)
        }
        placeholder="Search Shops"
        className="outline-none py-1 placeholder:text-[#0000004D]"
      />
    </div>
  );
};

export default SearchText;
