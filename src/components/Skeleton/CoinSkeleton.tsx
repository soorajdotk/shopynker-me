import { Skeleton } from "../ui/skeleton";

function CoinSkeleton() {
  return (
    <div className="flex gap-1 items-center">
      <Skeleton className="h-4 w-4 bg-[#cbcaca] rounded-md" /> 
      <Skeleton className="h-4 w-3 bg-[#cbcaca] rounded-md" /> 
    </div>
  );
}

export default CoinSkeleton;
