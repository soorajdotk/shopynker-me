import {
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  TableHeader,
} from "@/components/ui/table";
import { useState } from "react";
import { Star } from "lucide-react";
import TableMessage from "./TableMessage";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AdminSearchBar from "../Search/AdminSearchBar";
import { getShopReviews } from "@/services/admin/reviews_api";
import { toast } from "react-toastify";

type ReviewType = {
  id: number;
  rating: number;
  comment: string;
  created_at: string;
  reviewer: {
    id: number;
    username: string;
    profileImage?: string;
  };
  shop: {
    id: number;
    name: string;
  };
};

const ReviewsRatingsTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, isFetching, error, refetch } = useQuery({
    queryKey: ["AdminReviews", search, page],
    queryFn: () =>
      getShopReviews({
        limit: 10,
        page,
        search: search || undefined,
      }),
  });

  const handleDelete = async (reviewId: number) => {
    try {
      // Note: Delete endpoint doesn't exist in backend yet
      toast.info("Delete functionality not available yet");
      // await deleteShopReview(reviewId);
      // refetch();
      // toast.success("Review deleted successfully");
    } catch (error) {
      toast.error("Failed to delete review");
    }
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, index) => (
          <Star
            key={index}
            className={`w-4 h-4 ${
              index < rating
                ? "fill-yellow-400 text-yellow-400"
                : "text-gray-300"
            }`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Reviews & Ratings</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search by shop or reviewer"
        />

        <div className="flex gap-3 items-center">
          <span className="text-sm text-gray-600">
            Total Reviews: {data?.total || 0}
          </span>
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Reviewer</TableHead>
            <TableHead>Shop</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Comment</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isError ? (
            <TableMessage
              message={error.message}
              colSpan={6}
              className={"text-red-500"}
            />
          ) : isLoading || isFetching ? (
            <TableMessage message="Fetching reviews..." colSpan={6} />
          ) : data?.data?.length === 0 ? (
            <TableMessage message="No reviews found" colSpan={6} />
          ) : (
            data?.data?.map((review: ReviewType) => (
              <TableRow key={review.id}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {review.reviewer?.profileImage ? (
                      <img
                        src={review.reviewer.profileImage}
                        alt={review.reviewer.username}
                        className="w-8 h-8 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm">
                        {review.reviewer?.username?.[0]?.toUpperCase() || "U"}
                      </div>
                    )}
                    <span className="font-medium">
                      {review.reviewer?.username || "Unknown"}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="font-medium">
                    {review.shop?.name || "N/A"}
                  </span>
                </TableCell>
                <TableCell>{renderStars(review.rating)}</TableCell>
                <TableCell>
                  <div className="max-w-xs truncate" title={review.comment}>
                    {review.comment || "No comment"}
                  </div>
                </TableCell>
                <TableCell>
                  {new Date(review.created_at).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <ConfirmationBox
                    trigger={<DeleteButton />}
                    confirmText="Delete"
                    title="Delete Review"
                    description="Are you sure you want to delete this review? This action cannot be undone."
                    onClick={() => handleDelete(review.id)}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {data?.total > 0 && (
        <Pagination
          total={data.total}
          page={page}
          limit={10}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default ReviewsRatingsTable;
