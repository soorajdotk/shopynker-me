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
    <div className="flex gap-5 w-full rounded-2xl p-3 shrink-0 bg-[#f4f4f4]" onClick={()=>Navigate(`/store/${shopId}`)}>
      <img
        src={image}
        alt={`${shopName} image`}
        className="w-40 h-30 rounded-2xl"
      />
      <div>
        <h4 className="font-medium text-md">{shopName}</h4>
        <h4 className="text-[#707070] text-sm flex gap-1 items-center"> <MapPin className="w-3"/> {formatDistance(distance)} away</h4>
      </div>
    </div>
  );
};

export default ShopItemCard;
