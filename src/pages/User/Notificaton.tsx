import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { getNotificationData } from "@/services/public/public_api";
import NotificatonCard from "../../components/Items Cards/NotificatonCard";
import NotificationsCardSkeleton from "@/components/Skeleton/NotificationsCardSkeleton";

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

  const {
    data: Notifications,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["notifications-data"],
    queryFn: getNotificationData,
  });

  console.log("Notifications", Notifications);

  if (isError) return <p>Error: {error.message}</p>;

  return (
    <section className="p-5 overflow-hidden flex flex-col gap-5 h-screen w-full">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => Navigate("/")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]"
        />
        <h2 className="text-xl font-semibold">Notificaton</h2>
      </div>
      {isLoading ? (
        <NotificationsCardSkeleton />
      ) : Notifications && Notifications.length > 0 ? (
        <>
          {Notifications.map((notification: propsData) => (
            <div key={notification.id}>
              <NotificatonCard notification={notification} />
            </div>
          ))}
        </>
      ) : (
        <div className="flex justify-center items-center h-full">
          <p className="text-gray-500">No Notifications</p>
        </div>
      )}
    </section>
  );
};

export default Notificaton;
