import type {
  ExistingProductType,
  UpdateProductType,
} from "@/components/Product/types/ProductFormData";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const addProduct = async (formData: any) => {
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
  }
};

const moveOutOfStock = async ({
  shopId,
  productId,
}: {
  shopId: string;
  productId: number;
}) => {
  console.log(shopId, productId, "moveOutOfStock");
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
  console.log(shopId, productId, stock, "moveInStock");
  await apiClient.patch(`/shops/${shopId}/products/${productId}/instock`, {
    stock,
  });
};

const deleteProduct = async (productId: number) => {
  await apiClient.delete(`/products/${productId}`);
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

export {
  addProduct,
  moveInStock,
  deleteProduct,
  updateProduct,
  moveOutOfStock,
  getShopProducts,
  getAllProducList,
  addExistingProductToShop,
};
