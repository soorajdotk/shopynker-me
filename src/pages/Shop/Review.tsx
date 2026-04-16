import ReviewItemCard from "@/components/Items Cards/ReviewItemCard";
import ReviewItemCardSkeleton from "@/components/Skeleton/ReviewItemCardSkeleton ";
import SheetWrapper from "@/components/ui/SheetWrapper";
import { getShopReview } from "@/services/public/public_api";
import { useQuery } from "@tanstack/react-query";
import { MessageCircleDashed } from "lucide-react";
import ReviewForm from "./ReviewForm ";

type ReviewItem = {
  id: number;
  reviewer: {
    username: string;
    profileImage: string;
  };
  shop: {
    name: string;
    location: string | null;
    category: string | null;
    profileImage: string | null;
  };
  comment: string;
  starRating: number;
  created_at: string; // ISO date string
};

function Review({ shopId }: { shopId: string | undefined }) {
  const {
    data: shopReview,
    isLoading: isLoadingReview,
    isError: isErrorReview,
    error: errorReview,
  } = useQuery({
    queryKey: ["shop-reviews", shopId],
    queryFn: () => getShopReview(shopId!),
  });

  if (isErrorReview) return <p>Error:{errorReview.message}</p>;
  return (
    <>
      {isLoadingReview ? (
        <div className="flex flex-col gap-3 px-3">
          <span className="text-[#818181] text-sm">Reviews</span>
          {Array.from({ length: 4 }).map((_, idx) => (
            <ReviewItemCardSkeleton key={idx} />
          ))}
        </div>
      ) : shopReview.length === 0 ? (
        <>
          <div className="flex justify-between">
            <span className="text-[#818181] text-sm flex-2">Reviews</span>
            <SheetWrapper
              side="bottom"
              title="Add New Review"
              trigger={
                <span className="text-[#3b3939] text-sm font-bold cursor-pointer">
                  Post
                </span>
              }
              children={<ReviewForm shopId={shopId} />}
              className="bg-[#F9F9F9]"
              icon={MessageCircleDashed}
            />
          </div>
          <div className="flex justify-center items-center h-[300px]">
            <p className="text-gray-500">No Review Available</p>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3 px-3">
          <div className="flex justify-between">
            <span className="text-[#818181] text-sm flex-2">Reviews</span>
            <SheetWrapper
              side="bottom"
              title="Add New Review"
              trigger={
                <span className="text-[#3b3939] text-sm font-bold cursor-pointer">
                  Post
                </span>
              }
              children={<ReviewForm shopId={shopId} />}
              className="bg-[#F9F9F9]"
              icon={MessageCircleDashed}
            />
          </div>

          {shopReview?.map((item: ReviewItem, i: number) => (
            <ReviewItemCard
              key={i}
              rating={item.starRating}
              img={item.reviewer.profileImage}
              name={item.reviewer.username}
              review={item.comment}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Review;
