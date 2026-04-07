import { formatDistance } from "@/utils/convertDistance";
import { MapPin, ChevronRight } from 'lucide-react';
import { useNavigate } from "react-router-dom";

interface ShopListItemProps {
  shopName: string;
  image: string;
  distance: number;
  shopId: string;
}

const ShopListItem = ({ shopName, image, distance, shopId }: ShopListItemProps) => {
  const navigate = useNavigate();

  return (
    <div
      className="flex items-center relative bg-white border border-gray-100 p-3 gap-4 w-full rounded-[24px] cursor-pointer group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
      onClick={() => navigate(`/store/${shopId}`)}
    >
      <div className="relative overflow-hidden rounded-[16px] size-24 shrink-0 shadow-sm border border-gray-50">
        <img
          src={image}
          alt={`${shopName} image`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
      </div>

      <div className="flex flex-col justify-center flex-1 min-w-0 pr-2">
        <h3 className="font-bold text-lg text-gray-900 truncate tracking-tight leading-tight mb-1">{shopName}</h3>
        
        <div className="flex items-center gap-1.5 text-gray-500 bg-gray-50 w-fit px-2 py-1 rounded-md mb-3">
          <MapPin className="size-3.5 text-[var(--color-primary)]" />
          <span className="text-sm font-medium tracking-tight">
            {formatDistance(distance)} away
          </span>
        </div>

      </div>
      
      <div className="shrink-0 pr-2">
         <div className="size-10 bg-gray-50 group-hover:bg-[var(--color-primary)] group-hover:text-white text-[var(--color-primary)] rounded-full flex items-center justify-center transition-colors duration-300">
             <ChevronRight className="size-5" />
         </div>
      </div>
    </div>
  );
};

export default ShopListItem;
