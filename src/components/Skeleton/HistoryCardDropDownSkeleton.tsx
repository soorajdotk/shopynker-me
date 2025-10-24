import React from "react";
import { Skeleton } from "../ui/skeleton";

function HistoryCardDropDownSkeleton() {
  return (
    <div className="bg-white p-2 rounded-lg flex flex-col gap-3 w-full">
      <Skeleton className="h-4 w-full bg-[#cbcaca]" />
      <Skeleton className="h-4 w-full bg-[#cbcaca]" />
    </div>
  );
}

export default HistoryCardDropDownSkeleton;
