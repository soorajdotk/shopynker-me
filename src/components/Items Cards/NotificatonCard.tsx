import { Biohazard } from "lucide-react";
import { Link } from "react-router-dom";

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
  const handleClick = () => {
    window.open(
      "https://" + notification.actionUrl,
      "_blank",
      "noopener,noreferrer"
    );
  };
  return (
    <div
      className="flex items-center gap-2 rounded-md p-3"
      onClick={handleClick}
    >
      <div className="flex justify-center items-center text-[var(--color-text-primary)] rounded-md p-3 bg-blue-800">
        <Biohazard />
      </div>

      <div className="flex flex-1 flex-col overflow-hidden">
        <span className="font-semibold truncate">{notification.title}</span>
        <span className="text-[#7C7C7C] text-sm truncate">
          {notification.body}
        </span>
      </div>

      <button className="bg-[#F4F4F5] px-5 py-2 rounded-full flex justify-center item-center">
        View
      </button>
    </div>
  );
}

export default NotificatonCard;
