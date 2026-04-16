import type {
  ExistingProductType,
  UpdateProductType,
} from "@/components/Product/types/ProductFormData";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const addProduct = async (formData: unknown) => {
  await apiClient.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const getAllProducList = async ({ limit, page, search }: ListQueryType) => {
  const response = await apiClient.get("/products", {
    params: {
      limit,
      page,
      search,
    },
  });

  return response.data;
};

const addExistingProductToShop = async ({
  shopId,
  formData,
}: {
  shopId: string;
  formData: ExistingProductType;
}) => {
  await apiClient.post(`/shops/${shopId}/products`, formData);
};

const getShopProducts = async (
  { limit, page, search }: ListQueryType,
  shopId: string
) => {
  try {
    const response = await apiClient.get(`/shops/${shopId}/products`, {
      params: {
        limit,
        page,
        search,
      },
    });
    return response.data;
  } catch (err) {
    if (isAxiosError(err)) {
      const message = err.response?.data?.message || "Something went wrong";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
    throw err;
  }
};

const moveOutOfStock = async ({
  shopId,
  productId,
}: {
  shopId: string;
  productId: number;
}) => {
  await apiClient.patch(`/shops/${shopId}/products/${productId}/outofstock`);
};

const moveInStock = async ({
  shopId,
  productId,
  stock,
}: {
  shopId: string;
  productId: number;
  stock: number;
}) => {
  await apiClient.patch(`/shops/${shopId}/products/${productId}/instock`, {
    stock,
  });
};

const deleteProduct = async (productId: number,shopId: string) => {
  await apiClient.delete(`shops/${shopId}/products/${productId}`);
};

const updateProduct = async ({
  formData,
  shopId,
  productId,
}: {
  formData: UpdateProductType;
  shopId: string;
  productId: number;
}) => {
  await apiClient.put(`shops/${shopId}/products/${productId}`, formData);
};

const getTodaysSpecialList = async (shopId: string) => {
  const response = await apiClient.get(`/shops/${shopId}/products/todays-special`);
  return response.data.data;
};

const addTodaysSpecialProduct = async (shopId: string, productId: number) => {
  const response = await apiClient.post(`/shops/${shopId}/products/${productId}/todays-special`);
  return response.data;
};

const removeTodaysSpecialProduct = async (shopId: string, productId: number) => {
  const response = await apiClient.delete(`/shops/${shopId}/products/${productId}/todays-special`);
  return response.data;
};

export {
  addProduct,
  moveInStock,
  deleteProduct,
  updateProduct,
  moveOutOfStock,
  getShopProducts,
  getAllProducList,
  addExistingProductToShop,
  getTodaysSpecialList,
  addTodaysSpecialProduct,
  removeTodaysSpecialProduct,
};
