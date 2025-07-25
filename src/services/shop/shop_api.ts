import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";

const registerShop = async (formData: any) => {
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

const addProduct = async (formData: any) => {
  const response = await apiClient.post("/products", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export { registerShop, addProduct };
