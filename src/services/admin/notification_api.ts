import type {
  NotificationFormType,
  updateNotificationType,
} from "@/components/AdminForm/types/NotificationFormType";
import apiClient from "@/lib/apiClient";
import type { NotificationListQueryType } from "@/types/ListQueryType";

/* ================================
   ADMIN NOTIFICATION APIs
================================ */

// 🔹 Get All Notifications (Admin)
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

// 🔹 Create Notification
const createNotification = async (
  formData: NotificationFormType
) => {
  const response = await apiClient.post(
    "/notifications",
    formData
  );

  return response.data;
};

// 🔹 Get Single Notification Details
const getNotificationDetails = async (
  notificationId: number
) => {
  const response = await apiClient.get(
    `/notifications/${notificationId}`
  );

  return response.data.data;
};

// 🔹 Update Notification
const updateNotification = async ({
  notificationId,
  formData,
}: {
  notificationId: number;
  formData: updateNotificationType;
}) => {
  const response = await apiClient.patch(
    `/notifications/${notificationId}`,
    formData
  );

  return response.data;
};

// 🔹 Delete Single Notification
const deleteNotification = async (
  notificationId: number
) => {
  const response = await apiClient.delete(
    `/notifications/${notificationId}`
  );

  return response.data;
};

// 🔹 Admin Clear All Notifications
const deleteAllNotifications = async () => {
  const response = await apiClient.delete(
    "/notifications/admin/clear-all"
  );

  return response.data;
};

// 🔹 Admin Mark All As Read
const adminMarkAllAsRead = async ({
  userId,
  shopId,
}: {
  userId?: number;
  shopId?: number;
}) => {
  const response = await apiClient.patch(
    "/notifications/admin/mark-all-read",
    null,
    {
      params: {
        userId,
        shopId,
      },
    }
  );

  return response.data;
};

export {
  getNotifications,
  createNotification,
  deleteNotification,
  deleteAllNotifications,
  getNotificationDetails,
  updateNotification,
  adminMarkAllAsRead,
};