import { useState } from "react";
import ShopQr from "@/components/Shop/ShopQr";
import ShopLogoName from "@/components/Shop/ShopLogoName";
import ShopStatusChange from "@/components/Shop/ShopStatusChange";
import ShopInfo from "@/components/Shop/ShopInfo";

const ShopProfile = () => {
  const [showQr, setShowQr] = useState<boolean>(false);

  return (
    <div className="flex flex-col gap-3 items-center w-full ">
      <div
        onClick={() => setShowQr(!showQr)}
        className="flex flex-col gap-2 bg-[#fff] rounded-xl w-full cursor-pointer p-5 transition-all duration-300 ease-in-out"
      >
        <ShopLogoName showQr={showQr} />
        <ShopQr showQr={showQr} />
      </div>

      <ShopStatusChange />
      <ShopInfo />
    </div>
  );
};

export default ShopProfile;
