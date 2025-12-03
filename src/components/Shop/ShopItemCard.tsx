import { formatDistance } from "@/utils/convertDistance";
import { MapPin } from 'lucide-react';
import { useNavigate } from "react-router-dom";

interface ShopItemProps {
  shopName: string;
  image: string;
  distance: number;
  shopId: string;
}

const ShopItemCard = ({ shopName, image, distance, shopId }:ShopItemProps) => {

  const Navigate = useNavigate();
  return (
    <div className="flex gap-3 w-full h-3/10 rounded-2xl p-3 bg-[#f4f4f4] hover:cursor-pointer" onClick={()=>Navigate(`/store/${shopId}`)}>
      <img
        src={image}
        alt={`${shopName} image`}
        className="w-4/10 md:w-3/10 h-full object-cover rounded-2xl"
      />
      <div className="flex-1">
        <h4 className="font-medium text-[clamp(14px,3vw,30px)]">{shopName}</h4>
        <h4 className="text-[#707070] text-[clamp(10px,2vw,20px)] flex gap-1 items-center"> <MapPin className="size-[clamp(10px,2vw,30px)]"/> {formatDistance(distance)} away</h4>
      </div>
    </div>
  );
};

export default ShopItemCard;
