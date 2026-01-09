import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-toastify";
import { SheetClose } from "@/components/ui/sheet";
import { PostReview } from "@/services/public/public_api";
import type { AxiosError } from "axios";

type ApiErrorResponse = {
  message: string | string[];
  error: string;
  statusCode: number;
};

/* =======================
   Validation Schema
======================= */
const reviewSchema = yup.object({
  starRating: yup
    .number()
    .required("Star rating is required")
    .min(1, "Minimum rating is 1")
    .max(5, "Maximum rating is 5"),
  comment: yup
    .string()
    .required("Comment is required")
    .min(3, "Comment is too short"),
});

/* =======================
   Types
======================= */
type ReviewFormData = {
  starRating: number;
  comment: string;
};

type ReviewPayload = ReviewFormData & {
  shopPublicId: string;
};

/* =======================
   Component
======================= */
const ReviewForm = ({ shopId }: { shopId?: string }) => {
  const queryClient = useQueryClient();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ReviewFormData>({
    resolver: yupResolver(reviewSchema),
    defaultValues: {
      starRating: 1,
      comment: "bad review",
    },
  });

  /* =======================
     Mutation
  ======================= */
  const ReviewPostMutation = useMutation({
    mutationFn: (payload: ReviewFormData)=>PostReview(payload),
    onSuccess: (data) => {
      toast.success(data?.message || "Review created successfully");
      queryClient.invalidateQueries({
        queryKey: ["shop-reviews", shopId],
        refetchType: "active",
      });
      reset(); // clear form after success
    },
    onError: (error: AxiosError<ApiErrorResponse>) => {
      const messages = error?.response?.data?.message;

      if (Array.isArray(messages)) {
        messages.forEach((msg) => toast.error(msg));
      } else if (typeof messages === "string") {
        toast.error(messages);
      } else {
        toast.error("Something went wrong");
      }
    },
  });

  /* =======================
     Submit Handler
  ======================= */
  const onSubmit = (data: ReviewFormData) => {
    if (!shopId) {
      toast.error("Shop ID is missing");
      return;
    }

    const payload: ReviewPayload = {
      ...data,
      shopPublicId: shopId,
    };

    ReviewPostMutation.mutate(payload);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 bg-[#F4F4F5] p-4 rounded-xl"
    >
      {/* Star Rating */}
      <div className="flex flex-col gap-1">
        <label className="font-semibold">Star Rating</label>
        <select {...register("starRating")} className="p-2 rounded-md border">
          {[1, 2, 3, 4, 5].map((star) => (
            <option key={star} value={star}>
              {star}
            </option>
          ))}
        </select>
        {errors.starRating && (
          <span className="text-red-500 text-sm">
            {errors.starRating.message}
          </span>
        )}
      </div>

      {/* Comment */}
      <div className="flex flex-col gap-1">
        <label className="font-semibold">Comment</label>
        <textarea
          {...register("comment")}
          className="p-2 rounded-md border resize-none"
          rows={3}
        />
        {errors.comment && (
          <span className="text-red-500 text-sm">{errors.comment.message}</span>
        )}
      </div>

      <SheetClose asChild>
        <button
          type="submit"
          disabled={!shopId || ReviewPostMutation.isPending}
          className="bg-black text-white py-2 rounded-md disabled:opacity-50"
        >
          {ReviewPostMutation.isPending ? "Submitting..." : "Submit Review"}
        </button>
      </SheetClose>
    </form>
  );
};

export default ReviewForm;
