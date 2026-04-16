import { Skeleton } from "../ui/skeleton";

const ProductItemSkeleton = () => {
  return (
    <div className="flex flex-col gap-2 p-2 rounded-xl border-[#f0e9e9] border-2">
      <Skeleton className="h-32 w-full rounded-xl bg-[#cbcaca]" />
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-3/4 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="h-4 w-1/2 rounded-lg bg-[#cbcaca]" />
        <div className="flex justify-between items-center mt-auto">
          <Skeleton className="h-6 w-16 rounded-lg bg-[#cbcaca]" />
          <Skeleton className="h-8 w-8 rounded-full bg-[#cbcaca]" />
        </div>
      </div>
    </div>
  );
};

export default ProductItemSkeleton;
