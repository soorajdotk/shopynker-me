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
    getValues,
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
      style={{ scrollbarWidth: "none" }}
      className="flex flex-col justify-between gap-2 w-full px-2 pb-2 overflow-y-scroll h-full"
    >
      <div className="flex flex-col gap-2">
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
          placeholder="Select a Notification Type"
          required
          options={notificationTypes}
        />

        <SelectContainer
          label="Target Type"
          setValue={setValue}
          errors={errors}
          inputName="targetType"
          placeholder="Select a Target Type"
          required
          options={notificationTargetType}
        />

        {getValues("targetType") === "user" && (
          <InputBox
            label="User Id"
            inputName="userId"
            type="number"
            register={register}
            required={false}
            errors={errors}
            placeholder="Enter User Id"
          />
        )}

        {getValues("targetType") === "shop" && (
          <InputBox
            label="Shop Id"
            inputName="shopId"
            type="number"
            register={register}
            required={false}
            errors={errors}
            placeholder="Enter User Id"
          />
        )}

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
          required={true}
          errors={errors}
          placeholder="Enter Description"
        />
      </div>

      <div className="flex gap-3 mt-10">
        <SubmitButton
          text="Add Product"
          submittingText="Adding..."
          disabled={creating}
        />
        <SheetClose asChild>
          <button
            ref={closeRef}
            className="text-[#7F7F7F] border-[#E6E6E6] border-2 px-2 text-center w-1/2 rounded-md cursor-pointer active:bg-[#E6E6E6] active:text-[#7F7F7F]"
          >
            Cancel
          </button>
        </SheetClose>
      </div>
    </form>
  );
};

export default AddNotificationForm;
