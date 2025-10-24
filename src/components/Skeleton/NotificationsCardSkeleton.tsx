import { Skeleton } from "../ui/skeleton";

function NotificationsCardSkeleton() {
  return (
    // <Skeleton className="flex items-center gap-2 rounded-md p-3 border-3 border-[#cbcaca]">
    //   <Skeleton className="flex justify-center items-center rounded-md w-15 h-13 bg-[#cbcaca]"/>
    //   <div className="flex justify-between w-full">
    //     <div className="flex flex-col w-full gap-1">
    //       <Skeleton className="h-4 w-3/5 bg-[#cbcaca]" />
    //       <Skeleton className="h-3 w-2/5 bg-[#cbcaca]" />
    //     </div>
    //     <Skeleton className="bg-[#cbcaca] rounded-full w-1/5"/>
    //   </div>
    // </Skeleton>

    <Skeleton className="flex items-center gap-2 rounded-md p-3 border-3 border-[#cbcaca]">
      <Skeleton className="h-12 w-12 p-3 bg-[#cbcaca]" />

      <div className="flex flex-1 gap-2 flex-col overflow-hidden">
        <Skeleton className="h-4 w-2/3 bg-[#cbcaca]" />
        <Skeleton className="h-3 w-1/3 bg-[#cbcaca]" />
      </div>

      <Skeleton className="bg-[#cbcaca] px-5 py-3 rounded-full" />
    </Skeleton>
  );
}

export default NotificationsCardSkeleton;
