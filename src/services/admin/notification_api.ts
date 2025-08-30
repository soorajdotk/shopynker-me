import type { NotificationFormType } from "@/components/AdminForm/types/NotificationFormType";
import apiClient from "@/lib/apiClient";
import type { NotificationListQueryType } from "@/types/ListQueryType";

const getNotifications = async ({
  limit,
  page,
  search,
  userId,
  shopId,
  isRead,
  type,
}: NotificationListQueryType) => {
  const response = await apiClient.get("/notifications", {
    params: {
      limit,
      page,
      search,
      userId,
      shopId,
      isRead,
      type,
    },
  });
  return response.data;
};

const createNotification = async ({
  formData,
}: {
  formData: NotificationFormType;
}) => {
  const response = await apiClient.post("/notifications", formData);
  return response.data;
};

const deleteNotification = async (notificationId: number) => {
  await apiClient.delete(`/notifications/${notificationId}`);
};

const deleteAllNotifications = async () => {
  await apiClient.delete("/notifications/admin/clear-all");
};

export {
  getNotifications,
  createNotification,
  deleteNotification,
  deleteAllNotifications,
};
