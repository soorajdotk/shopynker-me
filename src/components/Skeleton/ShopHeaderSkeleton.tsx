import { Skeleton } from "../ui/skeleton";

function ShopHeaderSkeleton() {
  return (
    <header className="flex flex-col gap-3 p-5 sticky top-0 bg-white z-20">
      <div className="flex justify-between w-full">
        {/* Left side — profile image + name */}
        <div className="flex items-center w-full gap-3 mr-3">
          {/* Profile image */}
          <Skeleton className="w-13 h-13 rounded-full shrink-0 bg-[#cbcaca]" />

          {/* Shop name */}
          <Skeleton className="h-6 w-full bg-[#cbcaca] rounded-md" />
        </div>

        {/* Right side — follow button + menu icon */}
        <div className="flex items-center justify-center gap-3">
          {/* Follow button */}
          <Skeleton className="h-8 w-24 bg-[#cbcaca] rounded-full" />

          {/* Menu icon */}
          {/* <Skeleton className="h-6 w-6 bg-[#cbcaca] rounded-md" /> */}
        </div>
      </div>
    </header>
  );
}

export default ShopHeaderSkeleton;
