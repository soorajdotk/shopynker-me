import apiClient from "@/lib/apiClient";

const createOffer = async ({
  formData,
  shopId,
}: {
  formData: any;
  shopId: string;
}) => {
  await apiClient.post(`/shop-reward/${shopId}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export { createOffer };
