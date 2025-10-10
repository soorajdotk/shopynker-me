import apiClient from "@/lib/apiClient";
import type { BannerFormType } from "@/components/AdminForm/types/BannerFormType";

const getBanners = async () => {
  const response = await apiClient.get("/home/banners");
  return response.data;
};

const createBanner = async ({ formData }: { formData: BannerFormType }) => {
  const response = await apiClient.post("/home/banner", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const deleteBanner = async (bannerId: number) => {
  const response = await apiClient.delete(`/home/banner/${bannerId}`);
  return response.data;
};

export { getBanners, createBanner, deleteBanner };
