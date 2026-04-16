import { Bell, CheckCircle2 } from "lucide-react";
import { markNotificationAsRead } from "@/services/public/public_api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type propsData = {
  notification: {
    body?: string;
    id?: number;
    isRead?: boolean;
    sentAt?: string;
    targetType?: string;
    title?: string;
    type?: string;
    actionUrl: string;
  };
};

function NotificatonCard({ notification }: propsData) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: number) => markNotificationAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications-data"] });
      queryClient.invalidateQueries({ queryKey: ["unread-notification-count"] });
    },
    onError: (error) => {
      console.error("Failed to mark as read:", error);
    }
  });

  const handleClick = () => {
    if (!notification.isRead && notification.id) {
      mutation.mutate(notification.id);
    }

    if (notification.actionUrl) {
      const url = notification.actionUrl.startsWith("http")
        ? notification.actionUrl
        : "https://" + notification.actionUrl;

      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      className={`flex items-center gap-4 rounded-xl p-4 cursor-pointer transition-all border ${notification.isRead
        ? "bg-white border-transparent grayscale-[0.5] opacity-80"
        : "bg-blue-50/50 border-blue-100 shadow-sm hover:shadow-md"
        }`}
      onClick={handleClick}
    >
      <div className={`flex justify-center items-center rounded-full p-3 ${notification.isRead ? "bg-gray-100 text-gray-500" : "bg-blue-600 text-white"
        }`}>
        {notification.isRead ? <CheckCircle2 size={24} /> : <Bell size={24} />}
      </div>

      <div className="flex flex-1 flex-col overflow-hidden gap-1">
        <div className="flex justify-between items-start gap-2">
          <span className={`font-bold transition-colors ${notification.isRead ? "text-gray-600" : "text-gray-900"
            }`}>
            {notification.title}
          </span>
          {!notification.isRead && (
            <span className="w-2.5 h-2.5 bg-blue-600 rounded-full shrink-0 mt-1.5"></span>
          )}
        </div>
        <p className={`text-sm line-clamp-2 ${notification.isRead ? "text-gray-400" : "text-gray-600 font-medium"
          }`}>
          {notification.body}
        </p>
        {notification.sentAt && (
          <span className="text-[10px] text-gray-400 font-medium">
            {new Date(notification.sentAt).toLocaleDateString()} at {new Date(notification.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>

      <button className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${notification.isRead
        ? "bg-gray-100 text-gray-400 hover:bg-gray-200"
        : "bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
        }`}>
        View
      </button>
    </div>
  );
}

export default NotificatonCard;
