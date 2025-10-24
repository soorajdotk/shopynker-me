import { Skeleton } from "../ui/skeleton";

type Props = {
  rounded?: boolean;
  height?: string;
};

function ImageSliderSkeleton({
  rounded = false,
  height = "h-50",
}: Props) {
  return (
    <>
      <Skeleton
        className={`w-full ${height} bg-[#cbcaca] ${
          rounded ? "rounded-2xl" : ""
        }`}
      />

      {/* Dot Navigation */}
      <div className="flex justify-center mt-6 space-x-2">
        {/* Active dot bar simulation */}
        <Skeleton className="h-3 w-16 bg-[#cbcaca] rounded-full" />
        <Skeleton className="h-3 w-3 bg-[#cbcaca] rounded-full" />
        <Skeleton className="h-3 w-3 bg-[#cbcaca] rounded-full" />
      </div>
    </>
  );
}

export default ImageSliderSkeleton;
