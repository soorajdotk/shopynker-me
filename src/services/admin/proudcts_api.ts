import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const getProducts = async ({ search, limit, page }: ListQueryType) => {
  const response = await apiClient.get("/products", {
    params: {
      search,
      limit,
      page,
    },
  });
  return response.data;
};

const deleteProduct = async (productId: number) => {
  await apiClient.delete(`/products/${productId}`);
};

export { getProducts, deleteProduct };
