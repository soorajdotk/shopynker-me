import { Skeleton } from "../ui/skeleton";

function ShopFollowersSkeleton() {
  return (
    <div className="flex items-center space-x-2 mt-5 mb-4">
      {/* Avatar group skeletons */}
      <div className="flex -space-x-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton
            key={i}
            className="w-6 h-6 rounded-full border-2 border-white bg-[#cbcaca]"
          />
        ))}
      </div>

      {/* Follower count skeleton */}
      <Skeleton className="w-24 h-4 bg-[#cbcaca] rounded-md" />
    </div>
  );
}

export default ShopFollowersSkeleton;
