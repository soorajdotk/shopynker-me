import { Fan, Heart, Search } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

const SearchHeader = () => {
  const [query, setQuery] = useState<string>("camera");

  return (
    <div className="flex justify-between px-1">
      <div className="flex gap-2 items-center">
        <Fan />
        <input
          type="text"
          className="outline-none w-full placeholder:text-[#0000004D] "
          placeholder="Search"
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setQuery(e.target.value)
          }
        />
      </div>

      <div className="flex gap-3 items-center">
        <Search className="w-5" />
        <Heart className="w-5" />
        <Link to="/login" className="text-[#0000004D] cursor-pointer">
          Login
        </Link>
      </div>
    </div>
  );
};

export default SearchHeader;
