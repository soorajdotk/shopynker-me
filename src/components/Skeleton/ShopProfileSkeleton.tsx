import { Skeleton } from "../ui/skeleton";

const ShopProfileSkeleton = () => {
  return (
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 min-h-dvh items-center w-full bg-[#F9FAFB]">
      <Skeleton className="w-full h-32 rounded-xl bg-[#cbcaca]" />
      <Skeleton className="w-full h-32 rounded-xl bg-[#cbcaca]" />
      <div className="grid grid-cols-2 gap-2 bg-[#F9FAFB] w-full">
        <Skeleton className="w-full h-20 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-20 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-20 rounded-lg bg-[#cbcaca]" />
        <Skeleton className="w-full h-20 rounded-lg bg-[#cbcaca]" />
      </div>
    </div>
  );
};

export default ShopProfileSkeleton;
