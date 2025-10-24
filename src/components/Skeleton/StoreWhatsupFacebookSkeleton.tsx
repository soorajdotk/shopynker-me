import { Skeleton } from "../ui/skeleton";

function StoreWhatsupFacebookSkeleton() {
  return (
    <div className="flex flex-col px-3 py-5">
      <div className="flex flex-col items-center gap-3">
        <Skeleton className="bg-[#cbcaca] rounded-full h-15 w-15 flex justify-center items-center" />
      </div>
    </div>
  );
}

export default StoreWhatsupFacebookSkeleton;
