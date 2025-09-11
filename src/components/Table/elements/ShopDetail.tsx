import { MapPin, Phone } from "lucide-react";

const ShopDetail = ({
  name,
  district,
  whatsapp,
}: {
  name: string;
  district: string;
  whatsapp: string;
}) => {
  return (
    <div className="flex flex-col">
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
    </div>
  );
};

export default ShopDetail;
