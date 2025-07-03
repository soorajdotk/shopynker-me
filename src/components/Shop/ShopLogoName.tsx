import { shop_icon } from "@/constants/IconExport";
import React from "react";

interface ShopQrProps {
  showQr: boolean;
}

const ShopLogoName: React.FC<ShopQrProps> = ({ showQr }) => {
  return (
    <div className={` flex items-center gap-2 py-2 ${showQr && "flex-col"}`}>
      <img
        src={shop_icon}
        alt="shop icon"
        className={`${showQr ? "w-10" : "w-8"}`}
      />
      <h1
        className={` font-semibold ${
          showQr ? "text-center text-2xl" : "text-xl"
        }`}
      >
        Zara Store
      </h1>
    </div>
  );
};

export default ShopLogoName;
