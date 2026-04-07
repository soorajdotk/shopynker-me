import apiClient from "@/lib/apiClient";

// ✅ Get all coin tracking data
const getAdminCoins = async (page: number = 1, search: string = "") => {
  const response = await apiClient.get("/coins", {
    params: {
      page,
      search,
    },
  });
  return response.data;
};

export { getAdminCoins };
