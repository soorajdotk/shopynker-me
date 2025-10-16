import NearbyShops from "@/components/Reccomendation/NearbyShops";
import { useEffect, useRef, useState } from "react";
import { IoRestaurant } from "react-icons/io5";
import { FaPlug } from "react-icons/fa";
import { SiHomeassistantcommunitystore } from "react-icons/si";
import { HiShoppingBag } from "react-icons/hi2";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import Header from "@/components/Navbar/Header";
import SearchText from "@/components/Search/SearchText";
import ImageSlider, { type SlideData } from "../components/Image Slider/ImageSlider";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { useQuery } from "@tanstack/react-query";
import { getBannerData } from "@/services/public/public_api";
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
  

  const { data:bannerData, isLoading, isError, error } = useQuery({
    queryKey: ['home-banner-data'],
    queryFn: getBannerData
  })

  console.log('=+=', bannerData);

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();
    
    return () => {
      scrollHandler.detach();
    };
  }, []);
  
  if(isError) return <p>Error: { error.message }</p>

  return (
  <>
    <Header>
        <SearchText query={query} setQuery={setQuery} />
    </Header>

    <section className="px-10 mb-20 max-md:px-4 max-sm:px-5 overflow-hidden flex flex-col gap-3 w-full">
      
      <div ref={recentRef} className="flex overflow-x-scroll cursor-pointer" style={{ scrollbarWidth: "none" }}>
        {categories.map((item, index)=>(
            <div key={index} className="flex flex-col px-3 py-5">
              <div className="flex flex-col items-center gap-3 text-[#4B4B4B]">
                <div className="bg-[#014075] rounded-full h-15 w-15 flex justify-center items-center text-white">
                    {item.icon}
                </div>
                <span>{item.name}</span>
              </div>
            </div>
        ))}
      </div>
      
      { isLoading ? <ImageSliderSkeleton/> : <ImageSlider datatype="BannerData[]" slides={bannerData} rounded={true} dotBGColor="#000000" autoPlayInterval={3000}/> }

      <NearbyShops />
    </section>

    <MobileNavbar />
  </>
  );
};

export default Home;
