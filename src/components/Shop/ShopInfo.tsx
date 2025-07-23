import { TrendingDown, TrendingUp } from "lucide-react";

const ShopInfo = () => {
  return (
    <div className="grid grid-cols-2 gap-4 max-sm:gap-2 w-full px-4 max-md:px-2 pb-16">
      <div className="border-[#D5D5D5] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Followers</span>
        <span className="font-semibold text-2xl max-sm:text-xl">12458</span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingUp className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
      <div className="border-[#D5D5D5] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Followers</span>
        <span className="font-semibold text-2xl max-sm:text-xl">12458</span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingUp className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
      <div className="border-[#D5D5D5] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Followers</span>
        <span className="font-semibold text-2xl max-sm:text-xl">12458</span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingDown className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
      <div className="border-[#D5D5D5] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Followers</span>
        <span className="font-semibold text-2xl max-sm:text-xl">12458</span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingUp className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>


    </div>
  );
};

export default ShopInfo;
