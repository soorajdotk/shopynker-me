import { Skeleton } from "../ui/skeleton";

function ShopOpenAndCloseSkeleton() {
  return (
    <>
      <Skeleton className="flex-1 h-6 bg-[#cbcaca] rounded-2xl" />
      <Skeleton className="flex-1 h-6 bg-[#cbcaca] rounded-2xl" />
    </>
  );
}

export default ShopOpenAndCloseSkeleton;
