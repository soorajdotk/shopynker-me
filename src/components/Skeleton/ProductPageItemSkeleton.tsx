import { Skeleton } from "../ui/skeleton";

const ProductPageItemSkeleton = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 w-full">
      {[...Array(8)].map((_, i) => (
        <div key={i} className="flex flex-col border-[#cbcaca] border-[2px] p-2 gap-2 rounded-xl">
          <Skeleton className="rounded-lg bg-[#cbcaca] h-[120px] w-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-2/3 bg-[#cbcaca]" />
            <Skeleton className="h-3 w-1/3 bg-[#cbcaca]" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductPageItemSkeleton;
