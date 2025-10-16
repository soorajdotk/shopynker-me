import { FaPlug } from "react-icons/fa";
import { IoRestaurant } from "react-icons/io5";
import { HiShoppingBag } from "react-icons/hi2";
import Header from "@/components/Navbar/Header";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import SearchText from "@/components/Search/SearchText";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { getBannerData } from "@/services/public/public_api";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import ImageSlider from "../components/Image Slider/ImageSlider";
import NearbyShops from "@/components/Reccomendation/NearbyShops";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import ImageSliderSkeleton from "@/components/Skeleton/ImageSliderSkeleton";

const Home = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState<string>("");
  const [categories, setCategories] = useState<
    { name: string; icon: JSX.Element }[]
  >([
    { name: "Restaurant", icon: <IoRestaurant className="w-6 h-6" /> },
    { name: "Electronics", icon: <FaPlug className="w-6 h-6" /> },
    { name: "Supermarket", icon: <HiShoppingBag className="w-6 h-6" /> },
    {
      name: "Bakery",
      icon: <SiHomeassistantcommunitystore className="w-7 h-7" />,
    },
  ]);

  const {
    data: bannerData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["home-banner-data"],
    queryFn: getBannerData,
  });

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();

    return () => {
      scrollHandler.detach();
    };
  }, []);

  if (isError) return <p>Error: {error.message}</p>;

  return (
    <>
      <Header>
        <SearchText query={query} setQuery={setQuery} />
      </Header>

      <section className="px-10 mb-20 max-md:px-4 max-sm:px-5 overflow-hidden flex flex-col gap-3 w-full">
        <div
          ref={recentRef}
          className="flex overflow-x-scroll cursor-pointer"
          style={{ scrollbarWidth: "none" }}
        >
          {categories.map((item, index) => (
            <div
              onClick={() => setCategories(categories)}
              key={index}
              className="flex flex-col px-3 py-5"
            >
              <div className="flex flex-col items-center gap-3 text-[#4B4B4B]">
                <div className="bg-[#014075] rounded-full h-15 w-15 flex justify-center items-center text-white">
                  {item.icon}
                </div>
                <span>{item.name}</span>
              </div>
            </div>
          ))}
        </div>

        {isLoading ? (
          <ImageSliderSkeleton />
        ) : (
          <ImageSlider
            datatype="BannerData[]"
            slides={bannerData}
            rounded={true}
            dotBGColor="#000000"
            autoPlayInterval={3000}
          />
        )}
        <NearbyShops />
      </section>

      <MobileNavbar />
    </>
  );
};

export default Home;
