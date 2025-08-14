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

const getShopOffers = async (shopId: string) => {
  const response = await apiClient.get(`/shop-reward/${shopId}`);
  return response.data.data;
};

const updateOfferStatus = async ({
  shopId,
  isActive,
  rewardId,
}: {
  shopId: string;
  rewardId: number;
  isActive: boolean;
}) => {
  await apiClient.patch(`/shop-reward/${shopId}/${rewardId}`, {
    isActive,
  });
};

const deleteOffer = async ({
  shopId,
  rewardId,
}: {
  shopId: string;
  rewardId: number;
}) => {
  await apiClient.delete(`/shop-reward/${shopId}/${rewardId}`);
};

export { createOffer, getShopOffers, updateOfferStatus, deleteOffer };
