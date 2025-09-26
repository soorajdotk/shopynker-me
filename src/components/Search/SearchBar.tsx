import { Search } from "lucide-react";
import { useEffect, useState } from "react";

const SearchBar = ({
  onSearch,
  placeholder,
}: {
  onSearch: (query: string) => void;
  placeholder: string;
}) => {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(query);
    }, 500); // 500ms debounce

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    onSearch(debouncedQuery);
  }, [debouncedQuery, onSearch]);

  return (
    <div className="border-2 flex gap-2 items-center border-[#000] rounded-md py-2 px-2">
      <Search className="w-4 h-4 text-[#000]" />
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="outline-none placeholder:text-[#989898] text-sm w-full"
        placeholder={placeholder}
      />
    </div>
  );
};

export default SearchBar;
