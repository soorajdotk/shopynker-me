import { useState } from "react";
import ToggleSwitch from "../ui/ToggleSwitch";

const ShopStatusChange = () => {
  const [shopOpen, setShopOpen] = useState<boolean>(false);

  return (
    <div className="bg-[#fff] w-full select-none p-5 rounded-xl flex flex-col gap-2">
      <span className="text-[#00000080] text-sm">Current Status</span>
      <div className="flex justify-between items-center">
        <span className="text-[#000000] font-semibold ">Shop is closed</span>
        <ToggleSwitch
          shopOpen={shopOpen}
          onClick={() => setShopOpen(!shopOpen)}
        />
      </div>
    </div>
  );
};

export default ShopStatusChange;
