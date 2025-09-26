import { MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const ShopDetail = ({
  name,
  district,
  whatsapp,
  shopId,
}: {
  name: string;
  district: string;
  whatsapp: string;
  shopId: string;
}) => {
  return (
    <Link to={`/admin/shops/${shopId}`} className="flex flex-col">
      <span className="font-medium  text-[#374151]">{name}</span>
      {district && (
        <span className="flex gap-1 items-center text-xs text-[#A4A4A4] font-normal ">
          <MapPin className="w-3 text-black" /> {district}
        </span>
      )}
      {whatsapp && (
        <span className="flex gap-1 items-center text-xs text-[#A4A4A4] font-normal">
          <Phone className="w-3 text-black" /> {whatsapp}
        </span>
      )}
    </Link>
  );
};

export default ShopDetail;
