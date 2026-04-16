import { course_img1 } from "@/constants/ImageExport";
import { useEffect, useRef } from "react";
import { handleHorizontalScroll } from "@/utils/handleHorizontalScroll";
import { getNearByShops } from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import ShopItemSkeleton from "../Skeleton/ShopItemSkeleton";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { formatDistance } from "@/utils/convertDistance";

const TrendingShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const { customLocation } = useGlobalLocation();

  const {
    data: nearbyShops,
    isLoading,
    error,
  } = useQuery({
    enabled: !!(customLocation && customLocation.lat && customLocation.lng),
    queryKey: [
      "near-by-shops",
      customLocation
    ],
    queryFn: () =>
      getNearByShops({
        lat: customLocation?.lat as number,
        lng: customLocation?.lng as number,
        distance: 1000000,
      }),
  });


  type ShopType = {
    publicId: string;
    name: string;
    username: string;
    district: number | null;
    location: {
      latitude: number;
      longitude: number;
    };
    profileImage: string | null;
    profileUrl: string;
    created_at: string;
    distance: number;
  };

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();

    return () => scrollHandler.detach();
  }, []);

  if (error) return <p>Error: {error.message}</p>;
  if (!customLocation) return null;

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex justify-between items-end pr-2 pt-5">
        <div className="flex flex-col">
          <h2 className="font-bold text-2xl text-[#0F172A]">
            {nearbyShops?.length ? "Trending Now" : ""}
          </h2>
          {nearbyShops?.length ? (
            <p className="text-gray-500 text-sm font-medium mt-1">Most popular destinations this week</p>
          ) : null}
        </div>
        {nearbyShops?.length ? (
          <span
            onClick={() => navigate('/shops')}
            className="text-[#3E5C8A] font-semibold cursor-pointer text-sm shrink-0 mb-1 hover:underline"
          >
            View All
          </span>
        ) : null}
      </div>

      <div
        className="flex flex-col md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 py-2"
      >
        {isLoading ? (
          <>
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton className="hidden lg:block" />
          </>
        ) : (
          <>
            {nearbyShops?.slice(0, 3).map((shop: ShopType, index: number) => (
              <NearbyShopCard
                key={shop.publicId}
                shop={shop}
                index={index}
              />
            ))}
            {nearbyShops && nearbyShops.length > 6 && (
              <div
                onClick={() => navigate('/shops')}
                className="flex md:hidden items-center justify-center p-1 bg-[#F8FAFC] rounded-3xl border border-dashed border-gray-300 gap-2 cursor-pointer group w-fit mx-auto">
                <span className="text-gray-600 font-bold">Explore More</span>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:translate-x-1 transition-transform shadow-sm">
                  <ArrowRight className="text-gray-600" size={20} />
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default TrendingShops;

// Internal Component for Nearby Shop Card
const NearbyShopCard = ({ shop, index }: { shop: any, index: number }) => {
  const navigate = useNavigate();
  
  const badges = ["FEATURED", "TRENDING", "POPULAR"];
  const badge = badges[index % badges.length];

  return (
    <div 
      onClick={() => navigate(`store/${shop.publicId}`)}
      className="relative group cursor-pointer w-full aspect-[16/9] sm:aspect-[16/9] md:aspect-[4/3] rounded-[24px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      {/* Background Image */}
      <img
        src={shop.profileImage ?? course_img1}
        alt={shop.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent group-hover:from-black/90 transition-colors duration-500" />

      {/* Content Overlay */}
      <div className="absolute bottom-0 left-0 p-5 md:p-6 w-full flex flex-col gap-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
        {/* Badge */}
        <div className="w-fit px-2 py-0.5 rounded-md bg-[#5EEAD4] text-[#134E4A] text-[10px] md:text-xs font-bold tracking-wider mb-1">
          {badge}
        </div>

        {/* Shop Name */}
        <h3 className="text-lg md:text-xl font-bold text-white leading-tight drop-shadow-md">
          {shop.name}
        </h3>

        {/* Location / Info */}
        <div className="flex items-center text-white/90 text-xs md:text-sm font-medium gap-1.5">
          <span className="truncate">Specialty Shop</span>
          <span className="opacity-60">•</span>
          <span className="truncate">{formatDistance(shop.distance)}</span>
        </div>
      </div>
    </div>
  );
};


