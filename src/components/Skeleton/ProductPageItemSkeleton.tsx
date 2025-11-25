import { Skeleton } from "../ui/skeleton";

const ProductPageItemSkeleton = () => {
  return (
    <div className="flex flex-col border-[#cbcaca] border-[3px] p-3 gap-3 rounded-xl">
      {/* Image placeholder */}
      <Skeleton className="rounded-lg bg-[#cbcaca] h-[20vw]" />

      {/* Text placeholders */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-2/3 bg-[#cbcaca]" />
        <Skeleton className="h-3 w-1/3 bg-[#cbcaca]" />
      </div>
    </div>
  );
};

export default ProductPageItemSkeleton;
