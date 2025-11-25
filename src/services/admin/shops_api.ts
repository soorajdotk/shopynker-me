import type { ShopFormData } from "@/components/Register/types/ShopFormData";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const getAllShops = async ({ limit, page, search }: ListQueryType) => {
  const response = await apiClient.get("/shops", {
    params: {
      limit,
      page,
      search,
    },
  });
  return response.data;
};

const getShopDetailById = async (shopId: string) => {
  const response = await apiClient.get(`/shops/${shopId}`);
  return response.data.data;
};

const createShop = async ({ formData }: { formData: ShopFormData }) => {
  await apiClient.post("/shops", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

const editShopDetails = async ({
  shopId,
  formData,
}: {
  shopId: string;
  formData: unknown;
}) => {
  const response = await apiClient.put(`/shops/${shopId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const deleteShop = async (shopId: string) => {
  const response = await apiClient.delete(`/shops/${shopId}`);
  return response.data;
};

export {
  getAllShops,
  editShopDetails,
  deleteShop,
  createShop,
  getShopDetailById,
};
