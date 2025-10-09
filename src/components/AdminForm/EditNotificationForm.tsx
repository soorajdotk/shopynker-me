import { useQuery } from "@tanstack/react-query";
import { getNotificationDetails } from "@/services/admin/notification_api";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { updateNotification } from "./types/NotificationFormType";
import { updateNotificationSchema } from "./validationSchema/updateNotificationSchema";

const EditNotificationForm = ({
  notificationId,
}: {
  notificationId: number;
}) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["notificationDetails", notificationId],
    queryFn: () => getNotificationDetails(notificationId),
  });

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<updateNotification>({
    resolver: yupResolver(updateNotificationSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (data) {
      const formData = {
        
      };
    }
  }, [data, reset]);

  return <div>EditNotificationForm</div>;
};

export default EditNotificationForm;
