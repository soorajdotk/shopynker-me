import { Skeleton } from "../ui/skeleton";

function RewardCardSkeleton() {
  return (
    <div className="flex items-center gap-3 bg-[#F9F9F9] rounded-md p-3">
      {/* Icon placeholder */}
      <Skeleton className="rounded-md w-[90px] h-[70px] bg-[#cbcaca]" />

      {/* Right section */}
      <div className="flex flex-col w-full gap-2">
        {/* Reward name */}
        <Skeleton className="h-4 w-2/3 bg-[#cbcaca]" />

        {/* Description */}
        <Skeleton className="h-3 w-3/5 bg-[#cbcaca]" />

        {/* Coin requirement row */}
        <Skeleton className="h-4 w-1/3 bg-[#cbcaca]" />

        {/* Button */}
        <Skeleton className="mt-3 h-10 w-full rounded-md bg-[#cbcaca]" />
      </div>
    </div>
  );
}

export default RewardCardSkeleton;
