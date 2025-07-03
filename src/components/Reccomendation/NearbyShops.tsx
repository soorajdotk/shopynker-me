import {
  career_img,
  course_img,
  global_img,
  gudie_img,
} from "@/constants/ImageExport";
import ShopItem from "../Shop/ShopItem";
import { useEffect, useRef } from "react";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";

const NearbyShops = () => {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const shopData = [
    { id: 1, name: "Shop 1", image: career_img, distance: "1.2 km" },
    { id: 2, name: "Shop 2", image: course_img, distance: "1.2 km" },
    { id: 3, name: "Shop 3", image: global_img, distance: "1.2 km" },
    { id: 4, name: "Shop 4", image: gudie_img, distance: "1.2 km" },
    { id: 5, name: "Shop 5", image: career_img, distance: "1.2 km" },
    { id: 6, name: "Shop 6", image: course_img, distance: "1.2 km" },
    { id: 7, name: "Shop 7", image: global_img, distance: "1.2 km" },
    { id: 8, name: "Shop 8", image: gudie_img, distance: "1.2 km" },
    { id: 9, name: "Shop 9", image: career_img, distance: "1.2 km" },
    { id: 10, name: "Shop 10", image: course_img, distance: "1.2 km" },
    { id: 11, name: "Shop 11", image: global_img, distance: "1.2 km" },
    { id: 12, name: "Shop 12", image: gudie_img, distance: "1.2 km" },
  ];

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();

    return () => {
      scrollHandler.detach();
    };
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full">
      <h2 className="font-semibold text-lg">Nearby Suggested Shops</h2>
      <div
        ref={recentRef}
        className="flex gap-2 overflow-x-scroll cursor-pointer"
        style={{ scrollbarWidth: "none" }}
      >
        {shopData.map((shop) => (
          <ShopItem
            key={shop.id}
            shopName={shop.name}
            image={shop.image}
            distance={shop.distance}
          />
        ))}
      </div>
    </div>
  );
};

export default NearbyShops;
