import { Skeleton } from "../ui/skeleton";

const ReviewItemCardSkeleton = () => {
  return (
    <div className="bg-[#F4F4F5] p-3 flex gap-3 rounded-xl">
      {/* Profile image */}
      <Skeleton className="h-10 w-10 rounded-full bg-[#cbcaca]" />

      <div className="flex flex-col gap-2">
        {/* Name */}
        <Skeleton className="h-4 w-24 bg-[#cbcaca]" />

        {/* Review text */}
        <Skeleton className="h-3 w-48 bg-[#cbcaca]" />
      </div>
    </div>
  );
};

export default ReviewItemCardSkeleton;
