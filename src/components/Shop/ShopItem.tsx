import { formatDistance } from "@/utils/convertDistance";
import type React from "react";

interface ShopItemProps {
  shopName: string;
  image: string;
  distance: number;
}

const ShopItem: React.FC<ShopItemProps> = ({ shopName, image, distance }) => {
  return (
    <div className="flex flex-col gap-2 w-80 rounded-2xl p-3 shrink-0 bg-[#f4f4f4] justify-around">
      <img
        src={image}
        alt={`${shopName} image`}
        className="w-full h-40 rounded-2xl"
      />
      <h4 className="font-medium text-md">{shopName}</h4>
      <h4 className="text-[#707070] text-sm">{formatDistance(distance)} away</h4>
    </div>
  );
};

export default ShopItem;
