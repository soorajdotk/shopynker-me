import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";

const registerShop = async (formData: unknown) => {
  try {
    const response = await apiClient.post("/shops", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Registration successful");
    return response.status;
  } catch (error) {
    console.error(error);
    if (isAxiosError(error)) {
      const message = error.response?.data?.message || "Invalid credentials";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};

const shopAnalytics = async (shopId: string) => {
  try {
    const response = await apiClient.get(`/shop/${shopId}/overview`);
    return response.data.data;
  } catch (error) {
    console.error(error);
    if (isAxiosError(error)) {
      const message = error.response?.data?.message || "Failed to Fetch Data";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};

export { registerShop, shopAnalytics };
