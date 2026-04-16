import { formatDistance } from "@/utils/convertDistance";
import type React from "react";
import { useNavigate } from "react-router-dom";

interface ShopItemProps {
  shopName: string;
  image: string;
  distance: number;
  shopId: string;
}

const ShopItem: React.FC<ShopItemProps> = ({ shopName, image, distance,  shopId }) => {

  const Navigate = useNavigate();
  return (
    <div className="flex flex-col border border-gray-300 border-radius-3xl gap-2 w-80 rounded-2xl p-2 shrink-0 bg-[#f9f9f9] justify-around cursor-pointer hover:shadow-[0_12px_20px_-4px_rgba(0,0,0,0.25)]
 transition-all duration-300" onClick={()=> Navigate(`store/${shopId}`)}>
      <div className="overflow-hidden rounded-t-xl">
        <img
          src={image}
          alt={`${shopName} image`}
          className="w-full h-50 rounded-t-3xl object-cover hover:scale-125 transition-transform duration-500 hover:scale-110"
        />
      </div>
      <h4 className="font-medium text-md">{shopName}</h4>
      <h4 className="text-[#707070] text-sm">{formatDistance(distance)} away</h4>
    </div>
  );
};

export default ShopItem;
