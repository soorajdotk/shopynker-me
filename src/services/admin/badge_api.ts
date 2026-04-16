import apiClient from "@/lib/apiClient";

// ✅ Get all badges
const getBadge = async () => {
  const response = await apiClient.get("/badges");
  return response.data.data;
};

// ✅ Create badge
const createBadge = async (data: FormData) => {
  const response = await apiClient.post("/badges", data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// ✅ Update badge
const updateBadge = async (id: number, data: FormData) => {
  const response = await apiClient.put(`/badges/${id}`, data, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

// ✅ Delete badge
const deleteBadge = async (id: number) => {
  const response = await apiClient.delete(`/badges/${id}`);
  return response.data;
};

// ✅ Assign badge to a user
const assignBadge = async (userId: string, badgeId: number) => {
  const response = await apiClient.post("/badges/assign", { userId, badgeId });
  return response.data;
};

// ✅ Get badges assigned to a specific user
const getUserBadges = async (userId: string) => {
  const response = await apiClient.get(`/badges/user/${userId}`);
  return response.data.data;
};

export { getBadge, createBadge, updateBadge, deleteBadge, assignBadge, getUserBadges };
