import { course_img,course_img1 } from "@/constants/ImageExport";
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

const NearbyShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const navigate = useNavigate();

  // ✅ Use global location from Zustand
  const { customLocation } = useGlobalLocation();

  // Debug
  console.log("Selected Location:", customLocation);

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
    <div className="flex flex-col gap-2 w-full">
      <div className="flex justify-between items-center pr-2 pt-5">
        <h2 className="font-semibold text-xl text-[#0F172A]">
          {nearbyShops?.length ? "Nearby Suggested Shops" : ""}
        </h2>
        {nearbyShops?.length ? (
          <span
            onClick={() => navigate('/shops')}
            className="text-[#3E5C8A] font-semibold cursor-pointer text-sm shrink-0 hover:underline"
          >
            View All
          </span>
        ) : null}
      </div>

      <div
        className="flex lg:grid lg:grid-cols-6 gap-4 overflow-x-auto lg:overflow-visible cursor-pointer py-2 scrollbar-hide"
        style={{ scrollbarWidth: "none" }}
      >
        {isLoading ? (
          <>
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton className="hidden lg:block" />
            <ShopItemSkeleton className="hidden lg:block" />
            <ShopItemSkeleton className="hidden lg:block" />
          </>
        ) : (
          <>
            {nearbyShops?.slice(0, 6).map((shop: ShopType) => (
              <NearbyShopCard
                key={shop.publicId}
                shop={shop}
              />
            ))}
            {nearbyShops && nearbyShops.length > 6 && (
              <div
                onClick={() => navigate('/shops')}
                className="flex flex-col md:hidden min-w-[80px] w-[80px] items-center justify-center p-2 gap-2 cursor-pointer group shrink-0"
              >
                <div className="w-12 h-12 rounded-full bg-[#FFF9E6] flex items-center justify-center group-hover:bg-[#E2E8F0] transition-colors shadow-sm">
                  <ArrowRight className="text-[var(--color-primary)]" size={24} />
                </div>
                <span className="text-[var(--color-primary)] font-bold text-xs text-center">View All</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default NearbyShops;

// Internal Component for Nearby Shop Card
const NearbyShopCard = ({ shop }: { shop: any }) => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col w-[125px] sm:w-[150px] md:w-[180px] lg:w-[200px] shrink-0 bg-[#F4F4F5] rounded-[16px] p-2 md:p-3 gap-1 md:gap-2"
    >
      <div className="w-full h-[90px] sm:h-[110px] md:h-[140px] lg:h-[160px] rounded-[12px] overflow-hidden shrink-0">
        <img
          src={shop.profileImage ?? course_img1}
          alt={shop.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="flex flex-col gap-0.5 md:gap-1 px-0.5 mt-1">
        <h3 className="font-bold text-sm md:text-base text-black truncate">{shop.name}</h3>
        <div className="flex items-center text-gray-500 text-[10px] md:text-xs gap-1">
          <MapPin size={10} className="shrink-0 md:size-3" />
          <span className="truncate">{formatDistance(shop.distance)}</span>
        </div>
      </div>

      <Button
        onClick={() => navigate(`store/${shop.publicId}`)}
        className="w-full mt-auto py-1 md:py-2 text-[11px] md:text-sm"
      >
        Visit Shop
      </Button>
    </div>
  );
};

