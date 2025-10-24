import { Skeleton } from "../ui/skeleton";

function ProductProfileSkeleton() {
  return (
    <div className="flex flex-col gap-3 scroll-mt-[50px]">
      <Skeleton className="h-6 w-4/5 bg-[#cbcaca]" />
      <Skeleton className="h-4 w-2/3 bg-[#cbcaca]" />

      <div className="flex gap-2 mt-3 items-center">
        <Skeleton className="h-4 w-1/10 bg-[#cbcaca]" />
        <Skeleton className="h-4 w-1/10 bg-[#cbcaca]" />
      </div>
    </div>
  );
}

export default ProductProfileSkeleton;
