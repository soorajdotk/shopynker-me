import {
    notificationTypes,
  notificationTargetType,
} from "@/constants/dropDown";
import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import type { NotificationFormType } from "./types/NotificationFormType";
import { notificationSchema } from "./validationSchema/NotificationSchema";
import useNotificationActions from "@/hooks/useNotificationActions";
import SelectContainer from "../ui/SelectContainer";
import Textarea from "../ui/Textarea";

const AddNotificationForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created } = useNotificationActions();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<NotificationFormType>({
    resolver: yupResolver(notificationSchema),
    mode: "onChange",
  });

  const onSubmit = (data: NotificationFormType) => {
    create({ formData: data });
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2 w-full px-2 pb-2"
    >
      <InputBox
        label="Title"
        inputName="title"
        register={register}
        required
        errors={errors}
        placeholder="Enter Title"
      />

      <SelectContainer
        label="Notification Type"
        setValue={setValue}
        errors={errors}
        inputName="type"
        required
        options={notificationTypes}
      />

      <SelectContainer
        label="Target Type"
        setValue={setValue}
        errors={errors}
        inputName="targetType"
        required
        options={notificationTargetType}
      />

      <InputBox
        label="Notification Expiry Days"
        inputName="expiryDays"
        type="number"
        register={register}
        required
        errors={errors}
        placeholder="Enter Notification Expiry Days"
      />

      <InputBox
        label="Action Url"
        inputName="actionUrl"
        register={register}
        required
        errors={errors}
        placeholder="Enter Url"
      />

      <Textarea
        label="Description"
        inputName="body"
        register={register}
        required
        errors={errors}
        placeholder="Enter Description"
      />

      <SubmitButton
        text="Create Notification"
        submittingText="Creating..."
        disabled={creating}
      />
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default AddNotificationForm;
