import apiClient from "@/lib/apiClient";

export const getShopReviews = async ({
  limit = 10,
  page = 1,
  shopId,
}: {
  limit?: number;
  page?: number;
  shopId?: number;
}) => {
  const response = await apiClient.get("/shop/review", {
    params: { limit, page, shopId },
  });
  return response.data;
};

export const deleteShopReview = async (reviewId: number) => {
  await apiClient.delete(`/shop/review/${reviewId}`);
};
