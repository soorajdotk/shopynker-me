import { useState } from "react";
import SearchText from "@/components/Search/SearchText";
import ImageSlider from "@/components/Carousal/ImageSlider";
import { sliderImageList } from "@/constants/sliderImages";

const Home = () => {
  const [query, setQuery] = useState<string>("");

  return (
    <div className="px-10 max-md:px-4 max-sm:px-2 overflow-hidden flex flex-col gap-5 w-full">
      <SearchText query={query} setQuery={setQuery} />
      <ImageSlider
        images={sliderImageList}
        autoPlay={true}
        autoPlayInterval={1500}
        dots={true}
        navigation={false}
      />
    </div>
  );
};

export default Home;
