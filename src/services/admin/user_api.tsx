import apiClient from "@/lib/apiClient";
import type { ListQueryType } from "@/types/ListQueryType";

const getUsers = async ({ search, limit, page }: ListQueryType) => {
  const response = await apiClient.get("/users", {
    params: {
      search,
      limit,
      page,
    },
  });
  return response.data;
};

const deleteUser = async (userId: number) => {
  await apiClient.delete(`/users/${userId}`);
};

export { getUsers, deleteUser };
