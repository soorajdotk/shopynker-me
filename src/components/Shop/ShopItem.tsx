import type React from "react";

interface ShopItemProps {
  shopName: string;
  image: string;
  distance: string;
}

const ShopItem: React.FC<ShopItemProps> = ({ shopName, image, distance }) => {
  return (
    <div className="flex flex-col gap-2 w-72 rounded-xl p-2 shrink-0 bg-[#f4f4f4] h-60 justify-around">
      <img
        src={image}
        alt={`${shopName} image`}
        className="w-full h-40 rounded-t-md"
      />
      <h4 className="font-medium text-md">{shopName}</h4>
      <h4 className="text-[#707070] text-sm">{distance} away</h4>
    </div>
  );
};

export default ShopItem;
