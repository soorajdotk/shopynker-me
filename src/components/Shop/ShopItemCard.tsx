import { formatDistance } from "@/utils/convertDistance";
import { MapPin } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";

interface ShopItemProps {
  shopName: string;
  image: string;
  distance: number;
  shopId: string;
}

const ShopItemCard = ({ shopName, image, distance, shopId }: ShopItemProps) => {
  const navigate = useNavigate();

  return (
    <div
      className="flex flex-col relative bg-[#F4F4F5] p-3 gap-3 w-full rounded-2xl cursor-pointer group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      onClick={() => navigate(`/store/${shopId}`)}
    >
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={image}
          alt={`${shopName} image`}
          className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-semibold text-base truncate">{shopName}</span>
        <div className="flex items-center gap-1 text-gray-500 text-xs">
          <MapPin className="size-3" />
          <span>{formatDistance(distance)} away</span>
        </div>
      </div>

      <Button className="w-full mt-auto">
        Visit Shop
      </Button>
    </div>
  );
};

export default ShopItemCard;
