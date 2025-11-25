import { course_img } from "@/constants/ImageExport";
import ShopItem from "../Shop/ShopItem";
import { useEffect, useRef } from "react";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import { getNearByShops } from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import ShopItemSkeleton from "../Skeleton/ShopItemSkeleton";
import { useCurrentLocation } from "@/hooks/useCurrentLocation";

const NearbyShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);

  // ✅ Get user’s current location
  const {
    location,
    isError: isErrorLocation,
    error: errorLocation = "Unknown error",
  } = useCurrentLocation();

  console.log("location", location);

  const {
    data: narbyshops,
    isLoading,
    error,
  } = useQuery({
    enabled: !!(location?.lat && location?.lng),
    queryKey: ["near-by-shops"],
    queryFn: () =>
      getNearByShops({
        lat: location?.lat as number,
        lng: location?.lng as number,
        distance: 10000,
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

    return () => {
      scrollHandler.detach();
    };
  }, []);

  if (error) return <p>Error: {error.message}</p>;
  //if (isErrorLocation) return <p>Error: {errorLocation.message}</p>;

  if (isErrorLocation) return <p>Error: {String(errorLocation)}</p>;

  return (
    <div className="flex flex-col gap-2 w-full">
      <h2 className="font-semibold text-xl pt-5">
        {narbyshops?.length !== 0 ? "Nearby Suggested Shops" : ""}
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
          narbyshops?.map((shop: ShopType) => (
            <ShopItem
              key={shop.publicId}
              shopId={shop.publicId}
              shopName={shop.name}
              image={
                shop.profileImage === null ? course_img : shop.profileImage
              }
              distance={shop.distance}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default NearbyShops;
