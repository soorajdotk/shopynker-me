import type { addUserType } from "@/components/Add User/addUserType";
import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const getFollowersList = async ({ limit, page, search }: ListQueryType) => {
  const response = await apiClient.get("/shop-profile/me/followers", {
    params: {
      limit,
      page,
      search,
    },
  });

  return response.data;
};

const getFollowerDetails = async ({ followerId }: { followerId: string }) => {
  const response = await apiClient.get(`users/${followerId}/profile`);

  return response.data;
};

const addUser = async (formData: addUserType) => {
  await apiClient.post("/users/provision", formData);
};

const getCoinHistory = async ({ userId }: { userId: string }) => {
  const response = await apiClient.get(`/rewards/user/${userId}`);
  return response.data.data;
};

export { getFollowersList, getFollowerDetails, addUser, getCoinHistory };
