import { course_img } from "@/constants/ImageExport";
import ShopItem from "../Shop/ShopItem";
import { useEffect, useRef } from "react";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import { getNearByShops } from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import ShopItemSkeleton from "../Skeleton/ShopItemSkeleton";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";

const NearbyShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);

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
  if (!customLocation) return <p>Fetching location...</p>;

  return (
    <div className="flex flex-col gap-2 w-full">
      <h2 className="font-semibold text-xl pt-5">
        {nearbyShops?.length ? "Nearby Suggested Shops" : ""}
      </h2>

      <div
        ref={recentRef}
        className="flex gap-2 overflow-x-scroll cursor-pointer"
        style={{ scrollbarWidth: "none" }}
      >
        {isLoading ? (
          <>
            <ShopItemSkeleton />
            <ShopItemSkeleton />
            <ShopItemSkeleton />
          </>
        ) : (
          nearbyShops?.map((shop: ShopType) => (
            <ShopItem
              key={shop.publicId}
              shopId={shop.publicId}
              shopName={shop.name}
              image={shop.profileImage ?? course_img}
              distance={shop.distance}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default NearbyShops;
