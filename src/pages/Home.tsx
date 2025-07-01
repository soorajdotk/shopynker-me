import { useState } from "react";
import PrimaryCarousal from "@/components/Carousal/PrimaryCarousal";
import SearchText from "@/components/Search/SearchText";

const Home = () => {
  const [query, setQuery] = useState<string>("");


  return (
    <div className="px-2 overflow-hidden">
      <SearchText query={query} setQuery={setQuery} />
      <PrimaryCarousal />

    </div>
  );
};

export default Home;
