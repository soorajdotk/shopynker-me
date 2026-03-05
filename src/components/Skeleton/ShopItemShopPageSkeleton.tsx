import { Skeleton } from "../ui/skeleton";

const ShopItemShopPageSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 rounded-2xl w-full p-3 border-[#cbcaca] border-[2px]">
      {/* Image placeholder */}
      <Skeleton className="w-full aspect-square rounded-xl bg-[#cbcaca]" />

      {/* Text placeholders */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-full bg-[#cbcaca]" />
        <Skeleton className="h-3 w-1/2 bg-[#cbcaca]" />
      </div>
      <Skeleton className="h-9 w-full bg-[#cbcaca] mt-2 rounded-lg" />
    </div>
  );
};

export default ShopItemShopPageSkeleton;
