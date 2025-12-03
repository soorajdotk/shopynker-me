import React from "react";

interface ShopQrProps {
  showQr: boolean;
  shopName: string;
  shopIcon?: string | null;
}

const ShopLogoName: React.FC<ShopQrProps> = ({
  showQr,
  shopName,
  shopIcon,
}) => {
  return (
    <div className={` flex items-center gap-4 py-2 ${showQr && "flex-col"} transition-all duration-1000 ease-in-out`}>
      {shopIcon && (
        <img
          src={shopIcon}
          alt="shop icon"
          className="w-10 h-10 object-cover rounded-full"
        />
      )}
      <h1
        className={` font-semibold ${
          showQr ? "text-center text-2xl" : "text-xl"
        }`}
      >
        {shopName}
      </h1>
    </div>
  );
};

export default ShopLogoName;
