import { ChevronLeft, CheckCheck, Trash2, Bell } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getNotificationData,
  markAllNotificationsAsRead,
  clearMyNotifications
} from "@/services/public/public_api";
import NotificatonCard from "../../components/Items Cards/NotificatonCard";
import NotificationsCardSkeleton from "@/components/Skeleton/NotificationsCardSkeleton";
import { toast } from "react-toastify";

type propsData = {
  body: string;
  id: number;
  isRead: boolean;
  sentAt: string;
  targetType: string;
  title: string;
  type: string;
  actionUrl: string;
};

const Notificaton = () => {
  const Navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: Notifications,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["notifications-data"],
    queryFn: getNotificationData,
  });

  const markAllMutation = useMutation({
    mutationFn: markAllNotificationsAsRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications-data"] });
      queryClient.invalidateQueries({ queryKey: ["unread-notification-count"] });
      toast.success("All notifications marked as read");
    }
  });

  const clearAllMutation = useMutation({
    mutationFn: clearMyNotifications,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications-data"] });
      queryClient.invalidateQueries({ queryKey: ["unread-notification-count"] });
      toast.success("Notifications cleared");
    }
  });

  if (isError) {
    return (
      <section className="p-5 flex flex-col gap-5 min-h-screen w-full bg-gray-50">
        <div className="flex items-center py-5 justify-between w-full">
          <ChevronLeft
            onClick={() => Navigate("/")}
            className="p-2 size-10 rounded-full bg-white shadow-sm cursor-pointer hover:bg-gray-50"
          />
          <h2 className="text-xl font-bold">Notifications</h2>
          <div className="w-10"></div>
        </div>
        <div className="flex justify-center items-center h-[60vh] flex-col gap-3">
          <p className="text-red-500 font-medium">Error loading notifications</p>
          <p className="text-sm text-gray-500">{error?.message || "Unknown error"}</p>
          <button
            onClick={() => Navigate("/")}
            className="mt-2 px-6 py-2 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors"
          >
            Go Back Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="p-5 flex flex-col gap-6 min-h-screen w-full bg-gray-50">
      <div className="flex items-center py-5 justify-between w-full sticky top-0 bg-gray-50 z-10">
        <ChevronLeft
          onClick={() => Navigate("/")}
          className="p-2 size-10 rounded-full bg-white shadow-sm cursor-pointer hover:bg-gray-50"
        />
        <h2 className="text-xl font-bold">Notifications</h2>

        <div className="flex items-center gap-2">
          {Notifications && Notifications.length > 0 && (
            <>
              <button
                onClick={() => markAllMutation.mutate()}
                disabled={markAllMutation.isPending}
                className="p-2 rounded-full bg-white shadow-sm text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50"
                title="Mark all as read"
              >
                <CheckCheck size={20} />
              </button>
              <button
                onClick={() => {
                  if (window.confirm("Are you sure you want to clear all notifications?")) {
                    clearAllMutation.mutate();
                  }
                }}
                disabled={clearAllMutation.isPending}
                className="p-2 rounded-full bg-white shadow-sm text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                title="Clear all"
              >
                <Trash2 size={20} />
              </button>
            </>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col gap-4">
          <NotificationsCardSkeleton />
          <NotificationsCardSkeleton />
          <NotificationsCardSkeleton />
        </div>
      ) : Notifications && Notifications.length > 0 ? (
        <div className="flex flex-col gap-4">
          {Notifications.map((notification: propsData) => (
            <NotificatonCard key={notification.id} notification={notification} />
          ))}
        </div>
      ) : (
        <div className="flex justify-center items-center h-[60vh] flex-col gap-4">
          <div className="p-6 rounded-full bg-white shadow-sm">
            <Bell className="text-gray-300" size={48} />
          </div>
          <p className="text-gray-500 font-medium text-lg">Your inbox is empty</p>
          <p className="text-gray-400 text-sm">We'll notify you when something important happens.</p>
        </div>
      )}
    </section>
  );
};

export default Notificaton;
