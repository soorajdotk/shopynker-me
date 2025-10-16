import { course_img } from "@/constants/ImageExport";
import ShopItem from "../Shop/ShopItem";
import { useEffect, useRef } from "react";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import { getNearByShops } from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import ShopItemSkeleton from "../Skeleton/ShopItemSkeleton";

const NearbyShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);

  const {
    data: narbyshops,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["near-by-shops"],
    queryFn: () =>
      getNearByShops({
        lat: 12.9715,
        lng: 77.5945,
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

    return () => {
      scrollHandler.detach();
    };
  }, []);

  if (error) return <p>Error: {error.message}</p>;
  return (
    <div className="flex flex-col gap-2 w-full">
      <h2 className="font-semibold text-xl pt-5">Nearby Suggested Shops</h2>
      <div
        ref={recentRef}
        className="flex gap-2 overflow-x-scroll cursor-pointer"
        style={{ scrollbarWidth: "none" }}
      >
        { isLoading ? (
        <>
          <ShopItemSkeleton/>
          <ShopItemSkeleton/>
          <ShopItemSkeleton/>
        </>
        ) : (
          narbyshops.map((shop: ShopType) => (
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
