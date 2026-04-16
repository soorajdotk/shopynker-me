import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProfileHeaderSkeleton = () => {
  const navigate = useNavigate();
  return (
    <div className="flex items-center gap-2 border-[#cbcaca] border-[3px] rounded-md p-5">
      <ChevronLeft
        size={28}
        className="cursor-pointer shrink-0"
        onClick={() => navigate(-1)}
      />

      {/* Profile image skeleton */}
      <Skeleton className="w-[clamp(50px,10vw,100px)] h-[clamp(50px,10vw,100px)] bg-[#cbcaca] rounded-full" />

      <div className="flex flex-col gap-2 font-medium w-full">
        {/* Username skeleton */}
        <Skeleton className="h-4 w-3/4 rounded-md bg-[#cbcaca]" />

        {/* Email skeleton */}
        <Skeleton className="h-3 w-2/4 rounded-md bg-[#cbcaca]" />
      </div>
    </div>
  );
};

export default ProfileHeaderSkeleton;
