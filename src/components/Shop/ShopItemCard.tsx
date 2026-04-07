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
      className="flex flex-col relative bg-white border border-gray-100 p-3 gap-4 w-full rounded-3xl cursor-pointer group hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      onClick={() => navigate(`/store/${shopId}`)}
    >
      <div className="relative overflow-hidden rounded-2xl w-full aspect-square">
        <img
          src={image}
          alt={`${shopName} image`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        {/* Floating Distance Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1 shadow-sm border border-white/50">
          <MapPin className="size-3.5 text-[var(--color-primary)]" />
          <span className="text-xs font-semibold text-gray-800 tracking-tight">
            {formatDistance(distance)}
          </span>
        </div>
        
        {/* Subtle Gradient Overlay for premium feel */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/20 to-transparent mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>

      <div className="flex flex-col gap-3 px-1">
        <span className="font-bold text-[17px] text-gray-900 truncate tracking-tight">{shopName}</span>

        <Button 
          className="w-full h-11 rounded-xl font-semibold bg-gray-50 text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white transition-colors duration-300 shadow-none border border-gray-200"
        >
          Visit Shop
        </Button>
      </div>
    </div>
  );
};

export default ShopItemCard;
