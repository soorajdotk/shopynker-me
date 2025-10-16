import { Skeleton } from "../ui/skeleton";

function ShopItemSkeleton() {
  return (
    <Skeleton className="flex flex-col gap-2 w-80 rounded-2xl p-3 shrink-0 border-3 border-[#cbcaca] justify-around">
      <Skeleton className="w-full h-40 rounded-2xl bg-[#cbcaca] "/>
      <Skeleton className="h-3 w-40 bg-[#cbcaca] "/>
      <Skeleton className="h-3 w-20 bg-[#cbcaca] "/>        
    </Skeleton>
  );
}

export default ShopItemSkeleton;
