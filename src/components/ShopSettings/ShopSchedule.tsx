import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import ShopTimeSettings from "../Timing/ShopTimeSettings";

const ShopSchedule = () => {
  const navigate = useNavigate();
  return (
    <div className="px-10 max-md:px-2 bg-[#F9FAFB] min-h-screen">
      <div className="relative flex items-center py-4 w-full">
        <ChevronLeft
          onClick={() => navigate("/shop/settings")}
          className="absolute left-2 p-2 size-8 rounded-full bg-[#e8e2e2] cursor-pointer hover:bg-gray-200 active:bg-gray-300"
        />
        <h2 className="text-xl w-full text-center font-semibold">Settings</h2>
      </div>
      <ShopTimeSettings />
    </div>
  );
};

export default ShopSchedule;
