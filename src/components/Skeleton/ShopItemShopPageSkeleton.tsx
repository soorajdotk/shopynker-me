import { Skeleton } from "../ui/skeleton";

const ShopItemShopPageSkeleton = () => {
  return (
    <div className="flex gap-5 rounded-2xl w-full h-30 md:h-40 p-3 border-[#cbcaca] border-[3px]">
      {/* Image placeholder */}
      <Skeleton className="w-2/5 h-full rounded-2xl bg-[#cbcaca]" />

      {/* Text placeholders */}
      <div className="flex w-3/5 flex-col gap-3">
        <Skeleton className="h-5 w-full bg-[#cbcaca]" />
        <Skeleton className="h-4 w-1/2 bg-[#cbcaca]" />
      </div>
    </div>
  );
};

export default ShopItemShopPageSkeleton;
