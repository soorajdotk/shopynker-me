import { Skeleton } from "../ui/skeleton";

const ProductItemSkeleton = () => {
  return (
    <div className="flex gap-2 h-40 p-2 rounded-lg border-[#f0e9e9] border-4">
      <Skeleton className="h-full w-32 rounded-xl bg-[#cbcaca]" />
      <div className="flex flex-col justify-around gap-2">
        <Skeleton className="h-5 w-24 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="h-5 w-32 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="h-5 w-40 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="h-8 w-8 rounded-full bg-[#cbcaca]" />
      </div>
    </div>
  );
};

export default ProductItemSkeleton;
