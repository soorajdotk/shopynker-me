import { IoRestaurant } from "react-icons/io5";
import Header from "@/components/Navbar/Header";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import SearchText from "@/components/Search/SearchText";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { getBannerData, getCategoriesShop } from "@/services/public/public_api";
import ImageSlider from "../components/Image Slider/ImageSlider";
import NearbyShops from "@/components/Reccomendation/NearbyShops";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import ImageSliderSkeleton from "@/components/Skeleton/ImageSliderSkeleton";
import StoreWhatsupFacebookSkeleton from "@/components/Skeleton/StoreWhatsupFacebookSkeleton";
import { useNavigate } from "react-router-dom";

type categoriesType = {
  id: number;
  name: string;
  type: string;
  subCategories: string[];
};

const Home = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState<string>("");
  const navigate = useNavigate();

  // ✅ Fetch categories
  const {
    data: categories,
    isLoading: isLoadingCategories,
    error: errorCategories,
    isError: isErrorCategories,
  } = useQuery({
    queryKey: ["categories-shop-home"],
    queryFn: () => getCategoriesShop("shop"),
  });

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
  if (isErrorCategories) return <p>Error: {errorCategories.message}</p>;

  return (
    <div className="overflow-y-scroll">
      <Header>
        <SearchText
          query={query}
          setQuery={setQuery}
          onClick={() => navigate("/search")}
        />
      </Header>

      <section className="px-10 mt-10 mb-20 max-md:px-4 max-sm:px-5 flex flex-col gap-3 w-full">
        <div>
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
        </div>
        <h2 className="font-semibold text-xl pt-5">Categories</h2>
        <div ref={recentRef} className="flex cursor-pointer">
          {isLoadingCategories ? (
            <>
              <StoreWhatsupFacebookSkeleton />
              <StoreWhatsupFacebookSkeleton />
              <StoreWhatsupFacebookSkeleton />
            </>
          ) : (
            <>
              {categories?.map((item: categoriesType) => (
                <div
                  key={item.id}
                  className="flex flex-col px-3 py-5"
                  onClick={() => navigate("/shops", { state: item.id })}
                >
                  <div className="flex flex-col items-center gap-3 text-[#4B4B4B]">
                    <div className="bg-[#014075] rounded-full h-15 w-15 flex justify-center items-center text-white">
                      <IoRestaurant className="w-6 h-6" />
                    </div>
                    <span>{item.name}</span>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
        <NearbyShops />
      </section>

      <MobileNavbar />
    </div>
  );
};

export default Home;
