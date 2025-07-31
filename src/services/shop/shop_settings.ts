import { isAxiosError } from "axios";
import apiClient from "@/lib/apiClient";
import { toast } from "react-toastify";

const getShopTimings = async (shopId: string) => {
  const response = await apiClient.get(`/shop/${shopId}/timing`);

  return response.data?.data;
};

const isShopOpen = async (shopId: string) => {
  const response = await apiClient.get(`/shop/${shopId}/timing/is-open`);

  return response.data;
};

const updateShopTimings = async ({
  shopId,
  formData,
}: {
  shopId: string;
  formData: any;
}) => {
  try {
    const response = await apiClient.put(`/shop/${shopId}/timing`, formData);
    toast.success("Timings updated");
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

export { getShopTimings, isShopOpen, updateShopTimings };
