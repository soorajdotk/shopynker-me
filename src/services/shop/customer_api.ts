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

export { getFollowersList, getFollowerDetails };
