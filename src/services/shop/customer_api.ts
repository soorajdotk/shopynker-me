import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const getFollowersList = async ({ limit, page, search }: ListQueryType) => {
  console.log("getFollowersList", limit, page, search);
  const response = await apiClient.get("/shop-profile/me/followers");

  return response.data;
};

export { getFollowersList };
