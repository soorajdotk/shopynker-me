import { course_img } from "@/constants/ImageExport";
import { MapPin } from 'lucide-react';

const ShopItemCard = () => {
  return (
    <div className="flex gap-5 w-full rounded-2xl p-3 shrink-0 bg-[#f4f4f4]">
      <img
        src={course_img}
        alt="Shop image"
        className="w-40 h-30 rounded-2xl"
      />
      <div>
        <h4 className="font-medium text-md">ABC Shop</h4>
        <h4 className="text-[#707070] text-sm flex gap-1 items-center"> <MapPin className="w-3"/> <span>25km away</span></h4>
      </div>
    </div>
  );
};

export default ShopItemCard;
