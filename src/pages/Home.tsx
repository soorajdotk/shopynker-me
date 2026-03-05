
import { UtensilsCrossed, Smartphone, ShoppingBasket, Croissant, Store, Pill } from "lucide-react";
import Header from "@/components/Navbar/Header";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import SearchText from "@/components/Search/SearchText";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { getBannerData, getCategoriesShop, getTrendingProducts, getRecentlyViewedProducts } from "@/services/public/public_api";
import ImageSlider from "../components/Image Slider/ImageSlider";
import NearbyShops from "@/components/Reccomendation/NearbyShops";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import ImageSliderSkeleton from "@/components/Skeleton/ImageSliderSkeleton";
import StoreWhatsupFacebookSkeleton from "@/components/Skeleton/StoreWhatsupFacebookSkeleton";
import { useNavigate } from "react-router-dom";
import ItemList from "@/components/UserProducts/ItemList";
import TrendingShops from "@/components/Reccomendation/TrendingShop";
import RecentlyViewedShops from "@/components/Reccomendation/RecentlyViewedShops";

type categoriesType = {
  id: number;
  name: string;
  type: string;
  subCategories: string[];
};

const getCategoryIcon = (name: string) => {
  const lowerName = name.toLowerCase();

  if (lowerName.includes("restaurant") || lowerName.includes("food")) {
    return <UtensilsCrossed className="w-5 h-5" />;
  }
  if (lowerName.includes("toys") || lowerName.includes("games")) {
    return <UtensilsCrossed className="w-5 h-5" />;
  }
  if (lowerName.includes("electronics") || lowerName.includes("mobile")) {
    return <Smartphone className="w-5 h-5" />;
  }
  if (lowerName.includes("supermarket") || lowerName.includes("grocery")) {
    return <ShoppingBasket className="w-5 h-5" />;
  }
  if (lowerName.includes("bakery") || lowerName.includes("cake")) {
    return <Croissant className="w-5 h-5" />;
  }
  if (lowerName.includes("pharmacy") || lowerName.includes("medicine")) {
    return <Pill className="w-5 h-5" />;
  }

  return <Store className="w-5 h-5" />;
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
    <div className="bg-[var(--color-secondary)] min-h-screen w-full text-[var(--color-primary)]">
      <Header>
        <SearchText
          query={query}
          setQuery={setQuery}
          onClick={() => navigate("/search")}
        />
      </Header>
      {/* <h2 className="font-semibold text-xl pt-5">Categories</h2> */}


      {/* <h2 className="font-semibold text-xl pt-5">Categories</h2> */}

      <section className="flex flex-col gap-3 w-full max-w-6xl mx-auto h-fit px-5 pt-5 md:pb-5">
        <div >
          {isLoading ? (
            <ImageSliderSkeleton />
          ) : (
            <ImageSlider
              datatype="BannerData[]"
              slides={bannerData}
              rounded={true}
              dotBGColor="#000000"
              autoPlayInterval={2000}
            />
          )}
        </div>
      </section>
      <div
        ref={recentRef}
        className="flex overflow-x-auto lg:flex-wrap lg:justify-center gap-6 py-6 px-5 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      >
        {isLoadingCategories ? (
          <>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
            <div className="flex-shrink-0"><StoreWhatsupFacebookSkeleton /></div>
          </>
        ) : (
          <>
            {categories?.map((item: categoriesType) => (
              <div
                key={item.id}
                className="flex flex-col items-center cursor-pointer flex-shrink-0"
                onClick={() => navigate("/shops", { state: item.id })}
              >
                <div className="flex flex-col items-center gap-2 text-[var(--color-primary)]">
                  <div className="bg-[var(--color-primary)] rounded-full h-12 w-12 md:h-14 md:w-14 lg:h-16 lg:w-16 flex justify-center items-center text-[var(--color-secondary)] hover:bg-[#00305a] transition">
                    {getCategoryIcon(item.name)}
                  </div>
                  <span className="text-[10px] md:text-sm font-medium text-center leading-tight">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
      <section className="flex flex-col gap-5 w-full max-w-7xl mx-auto h-fit px-5 pt-5 pb-20">

        <NearbyShops />

        {/* Trending Products */}
        <TrendingShops />

        {/* Recently Viewed Products */}
        <RecentlyViewedShops />
      </section>

      <MobileNavbar />
    </div>
  );
};

export default Home;
