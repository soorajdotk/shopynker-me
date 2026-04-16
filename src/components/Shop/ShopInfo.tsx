import type React from "react";
import { TrendingDown, TrendingUp } from "lucide-react";

interface shopInfoProps {
  coinsDistributed: number;
  followers: number;
  profileViews: number;
  totalProducts: number;
}

const ShopInfo: React.FC<shopInfoProps> = ({
  coinsDistributed,
  followers,
  profileViews,
  totalProducts,
}) => {
  return (
    // <div className="grid grid-cols-2 gap-4 max-sm:gap-2 w-full">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-sm:gap-2 w-full">
      <div className="border-[#D5D5D5] bg-[#F9F9F9] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Followers</span>
        <span className="font-semibold text-2xl max-sm:text-xl">
          {followers}
        </span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingUp className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
      <div className="border-[#D5D5D5] bg-[#F9F9F9] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Profile Views</span>
        <span className="font-semibold text-2xl max-sm:text-xl">
          {profileViews}
        </span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingUp className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
      <div className="border-[#D5D5D5] bg-[#F9F9F9] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Total Products</span>
        <span className="font-semibold text-2xl max-sm:text-xl">
          {totalProducts}
        </span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingDown className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
      <div className="border-[#D5D5D5] bg-[#F9F9F9] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
        <span className="text-[#00000080] text-sm">Coins Distributed</span>
        <span className="font-semibold text-2xl max-sm:text-xl">
          {coinsDistributed}
        </span>
        <div className="flex gap-2 flex-wrap max-sm:text-sm items-center">
          <TrendingUp className="w-5" /> <span>+ 12% this week</span>
        </div>
      </div>
    </div>
  );
};

export default ShopInfo;
