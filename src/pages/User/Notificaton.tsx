import { ChevronLeft } from "lucide-react";
import { useNavigate } from 'react-router-dom'
import FollowCard from "../../components/Items Cards/FollowCard";
import NotificatonCard from "../../components/Items Cards/NotificatonCard";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { getNotificationData } from "@/services/public/public_api";

type propsData = {
  body: string;
  id: number;
  isRead: boolean;
  sentAt: string;
  targetType: string;
  title: string;
  type: string;
}


const Notificaton = () => {

  const Navigate = useNavigate()

  const { data:Notifications, isLoading, isError, error } = useQuery({
    queryKey: ['notifications-data'],
    queryFn: getNotificationData
  })

  if (isLoading) return <p>Loading...</p>
  if (isError) return <p>Error: { error.message }</p>

  console.log("^^^^^^", Notifications);

  return (
    <section className="px-3 pt-5 overflow-hidden flex flex-col gap-5 w-full pb-20">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={ ()=> Navigate('/') } className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />
        <h2 className="text-xl font-semibold">Notificaton</h2>
      </div>

      {Notifications.map((notification: propsData) => (
        <div key={notification.id}>
          <NotificatonCard notification={notification} />
        </div>
      ))}
      
    </section>
  );
};

export default Notificaton;
