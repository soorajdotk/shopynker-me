import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";
import type { ExistingProductType } from "@/components/Product/types/ProductFormData";

const addProduct = async (formData: any) => {
  try {
    const response = await apiClient.post("/products", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Product added");
    return response.status;
  } catch (err) {
    if (isAxiosError(err)) {
      const message = err.response?.data?.message || "Invalid credentials";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};

const getAllProducList = async ({ limit, page, search }: ListQueryType) => {
  const response = await apiClient.get("/products", {
    params: {
      limit,
      page,
      search,
    },
  });

  console.log(response.data, "response");
  return response.data;
};

const addExistingProductToShop = async ({
  shopId,
  formData,
}: {
  shopId: string;
  formData: ExistingProductType;
}) => {
  try {
    const response = await apiClient.post(
      `/shops/${shopId}/products`,
      formData
    );
    toast.success("Product added");
    return response.status;
  } catch (err) {
    if (isAxiosError(err)) {
      const message = err.response?.data?.message || "Something went wrong";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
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

export {
  addProduct,
  getAllProducList,
  addExistingProductToShop,
  getShopProducts,
};
