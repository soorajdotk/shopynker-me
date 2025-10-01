import apiClient from "@/lib/apiClient";
import type { RewardFormType } from "@/components/AdminForm/types/rewardFormType";
import type { updateProductType } from "@/components/AdminForm/types/productFormType";

const getRewards = async () => {
  const response = await apiClient.get("/rewards");
  return response.data;
};

const createReward = async (data: RewardFormType) => {
  const response = await apiClient.post("/rewards", data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

const deleteReward = async (id: number) => {
  const response = await apiClient.delete(`/rewards/${id}`);
  return response.data;
};

const updateReward = async ({
  id,
  data,
}: {
  id: number;
  data: updateProductType;
}) => {
  const response = await apiClient.put(`/rewards/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
};

export { getRewards, createReward, deleteReward, updateReward };
