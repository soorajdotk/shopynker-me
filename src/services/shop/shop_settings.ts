import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";

const getShopTimings = async (shopId: string) => {
  const response = await apiClient.get(`/shop/${shopId}/timing`);

  return response.data?.data;
};

const isShopOpen = async (shopId: string) => {
  const response = await apiClient.get(`/shop/${shopId}/timing/is-open`);

  return response.data.isOpen;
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

const toggleShopClose = async ({
  shopId,
  dayOfWeek,
  isClosedToday,
}: {
  shopId: string;
  dayOfWeek: number;
  isClosedToday: boolean;
}) => {
  console.log(shopId, dayOfWeek, isClosedToday, "toggleShopClose");
  try {
    const response = await apiClient.patch(
      `/shop/${shopId}/timing/toggle-closed`,
      {
        dayOfWeek,
        isClosedToday,
      }
    );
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

export { getShopTimings, isShopOpen, updateShopTimings, toggleShopClose };
