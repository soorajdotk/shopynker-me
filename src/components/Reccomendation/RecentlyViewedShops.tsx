import { course_img1 } from "@/constants/ImageExport";
import { useEffect, useRef } from "react";
import { handleHorizontalScroll } from "@/utils/handleHorizontalScroll";
import { getNearByShops } from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import ShopItemSkeleton from "../Skeleton/ShopItemSkeleton";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";
import { useNavigate } from "react-router-dom";
import { MapPin, ArrowRight } from "lucide-react";
import { formatDistance } from "@/utils/convertDistance";
import { Button } from "../ui/button";

const RecentlyViewedShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  const { customLocation } = useGlobalLocation();

  console.log("Selected Location:", customLocation);

  const {
    data: nearbyShops,
    isLoading,
    error,
  } = useQuery({
    enabled: !!(customLocation && customLocation.lat && customLocation.lng),
    queryKey: ["near-by-shops", customLocation],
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
      {/* Section Header */}
      <div className="flex justify-between items-center pr-2 pt-5">
        <h2 className="font-semibold text-xl text-[#0F172A]">
          {nearbyShops?.length ? "Recently viewed shops" : ""}
        </h2>
        {nearbyShops?.length ? (
          <span
            onClick={() => navigate("/shops")}
            className="text-[#3E5C8A] font-semibold cursor-pointer text-sm shrink-0 hover:underline"
          >
            View All
          </span>
        ) : null}
      </div>

      {/* 2-column grid on mobile, up to 4-column on large screens */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {isLoading ? (
          <>
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton className="hidden lg:block" />
            <ShopItemSkeleton className="hidden lg:block" />
          </>
        ) : (
          <>
            {nearbyShops?.slice(0, 4).map((shop: ShopType) => (
              <NearbyShopCard key={shop.publicId} shop={shop} />
            ))}

            {/* View All tile — shown when there are more than 8 shops */}
           
          </>
        )}
      </div>
       {nearbyShops && nearbyShops.length > 4 && (
              <div
                onClick={() => navigate('/shops')}
                className="flex md:hidden items-center justify-center p-1 bg-[#F8FAFC] rounded-3xl border border-dashed border-gray-300 gap-2 cursor-pointer group w-fit mx-auto">
                <span className="text-gray-600 font-bold">Explore More</span>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center group-hover:translate-x-1 transition-transform shadow-sm">
                  <ArrowRight className="text-gray-600" size={20} />
                </div>
              </div>
            )}
    </div>
  );
};

export default RecentlyViewedShops;

// Internal Component for Nearby Shop Card
const NearbyShopCard = ({ shop }: { shop: any }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col bg-[#F4F4F5] rounded-[16px] overflow-hidden gap-0">
      {/* Shop Image */}
      <div className="w-full h-[110px] sm:h-[130px] md:h-[150px] overflow-hidden">
        <img
          src={shop.profileImage ?? course_img1}
          alt={shop.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      {/* Shop Info */}
      <div className="flex flex-col gap-1 p-2.5">
        <h3 className="font-bold text-sm text-black truncate">{shop.name}</h3>

        <div className="flex items-center justify-between gap-1">
          <div className="flex items-center text-gray-500 text-[11px] gap-1">
            <MapPin size={10} className="shrink-0 text-[#185FA5]" />
            <span className="truncate">{formatDistance(shop.distance)}</span>
          </div>

          <button
            onClick={() => navigate(`store/${shop.publicId}`)}
            className="text-[10px] font-semibold text-[#185FA5] bg-[#E6F1FB] rounded-md px-2 py-1 hover:bg-[#B5D4F4] transition-colors shrink-0"
          >
            Visit
          </button>
        </div>
      </div>
    </div>
  );
};