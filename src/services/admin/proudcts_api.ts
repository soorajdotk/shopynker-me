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

const getProductById = async (productId: number) => {
  const response = await apiClient.get(`/products/${productId}`);
  return response.data.data;
};

const updateProduct = async ({
  productId,
  formData,
}: {
  productId: number;
  formData: unknown;
}) => {
  const response = await apiClient.patch(`/products/${productId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export { getProducts, deleteProduct, getProductById, updateProduct };
