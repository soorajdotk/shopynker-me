import {
  notificationTargetType,
  notificationTypes,
} from "@/constants/dropDown";
import Combobox from "../ui/Combobox";
import Textarea from "../ui/Textarea";
import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import SelectContainer from "../ui/SelectContainer";
import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { getUserList } from "@/services/shop/coin_api";
import { getDaysDifference } from "@/utils/formatDate";
import { getAllShops } from "@/services/admin/shops_api";
import type { userDetailType } from "@/context/userAuthType";
import useNotificationActions from "@/hooks/useNotificationActions";
import type { updateNotificationType } from "./types/NotificationFormType";
import { getNotificationDetails } from "@/services/admin/notification_api";
import { updateNotificationSchema } from "./validationSchema/updateNotificationSchema";

interface ShopItem {
  id: number;
  publicId: string;
  name: string;
  username: string;
  district: string | null;
  location: string | null;
  category: {
    id: number;
    name: string;
  };
  categories: {
    id: number;
    name: string;
  }[];
  whatsapp: string;
  isHomeBased: boolean;
  landmark: string | null;
  profileImage: string | null;
}

const EditNotificationForm = ({
  notificationId,
}: {
  notificationId: number;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [userPage, setUserPage] = useState(1);
  const [userSearchQuery, setUserSearchQuery] = useState("");
  const [shopPage, setShopPage] = useState(1);
  const [shopSearchQuery, setShopSearchQuery] = useState("");
  const { update, updated, updating } = useNotificationActions();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["notificationDetails", notificationId],
    queryFn: () => getNotificationDetails(notificationId),
  });

  const {
    control,
    reset,
    watch,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<updateNotificationType>({
    resolver: yupResolver(updateNotificationSchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (data) {
      const formData = {
        userId: data.recipients?.[0]?.userId ?? null,
        shopId: data.recipients?.[0]?.shopId ?? null,
        type: data.type,
        targetType: data.targetType,
        expiryDays: getDaysDifference(data.sentAt, data.expiresAt),
        title: data.title,
        body: data.body,
        actionUrl: data.actionUrl,
      };
      reset(formData);
    }
  }, [data, reset]);

  const targetType = watch("targetType");

  // Query for Users
  const {
    data: userList,
    isLoading: userLoading,
    isFetching: userFetching,
  } = useQuery({
    queryKey: ["userList", userSearchQuery, userPage],
    queryFn: () =>
      getUserList({ limit: 40, page: userPage, search: userSearchQuery }),
    enabled: targetType === "user",
  });

  // Query for Shops
  const {
    data: shopList,
    isLoading: shopLoading,
    isFetching: shopFetching,
  } = useQuery({
    queryKey: ["shopList", shopSearchQuery, shopPage],
    queryFn: () =>
      getAllShops({ limit: 40, page: shopPage, search: shopSearchQuery }),
    enabled: targetType === "shop",
  });

  const options =
    userList?.data?.map((user: userDetailType) => ({
      value: user.id,
      label: user.username || user.firstName,
    })) || [];

  const shopOptions =
    shopList?.data?.map((shop: ShopItem) => ({
      value: shop.id,
      label: shop.name,
    })) || [];

  const handleSearch = (query: string, target: "user" | "shop") => {
    if (target === "user") {
      setUserSearchQuery(query);
      setUserPage(1);
    } else {
      setShopSearchQuery(query);
      setShopPage(1);
    }
  };

  const handleScrollBottom = (target: "user" | "shop") => {
    if (target === "user") {
      if (userList?.total / userList.limit <= userPage) return;
      setUserPage((prev) => prev + 1);
    } else {
      if (shopList?.total / shopList.limit <= shopPage) return;
      setShopPage((prev) => prev + 1);
    }
  };

  const onSubmit = (data: updateNotificationType) => {
    console.log(data, "data");
    update({ formData: data, notificationId });
  };

  useEffect(() => {
    if (updated) closeRef.current?.click();
  }, [updated]);

  useEffect(() => {
    setValue("userId", undefined, { shouldValidate: true });
    setValue("shopId", undefined, { shouldValidate: true });
  }, [targetType, setValue]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading Notification data...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-500">Failed to load Notification data</p>
      </div>
    );
  }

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
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <SelectContainer
          label="Notification Type"
          control={control}
          errors={errors}
          inputName="type"
          placeholder="Select a Notification Type"
          required
          options={notificationTypes}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />

        <SelectContainer
          label="Target Type"
          control={control}
          errors={errors}
          inputName="targetType"
          placeholder="Select a Target Type"
          required
          options={notificationTargetType}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />

        {/* User Combobox */}
        {targetType === "user" && (
          <Controller
            name="userId"
            control={control}
            render={({ field: { value, onChange } }) => (
              <Combobox<number>
                label="Target User"
                value={value ?? null}
                onChange={onChange}
                onSearch={(query) => handleSearch(query, "user")}
                onScrollBottom={() => handleScrollBottom("user")}
                options={options}
                loading={userLoading || userFetching}
                placeholder="Select a User"
                error={errors.userId?.message}
              />
            )}
          />
        )}

        {targetType === "shop" && (
          <Controller
            name="shopId"
            control={control}
            render={({ field: { value, onChange } }) => (
              <Combobox<number>
                label="Target Shop"
                value={value ?? null}
                onChange={onChange}
                onSearch={(query) => handleSearch(query, "shop")}
                onScrollBottom={() => handleScrollBottom("shop")}
                options={shopOptions}
                loading={shopLoading || shopFetching}
                placeholder="Select a Shop"
                error={errors.shopId?.message}
              />
            )}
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
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        {/* <Select */}

        <InputBox
          label="Action Url"
          inputName="actionUrl"
          register={register}
          required
          errors={errors}
          placeholder="Enter Url"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <Textarea
          label="Description"
          inputName="body"
          register={register}
          required={true}
          errors={errors}
          placeholder="Enter Description"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />
      </div>

      <div className="flex gap-3 mt-10">
        <SubmitButton
          text="Update Notification"
          submittingText="Adding..."
          disabled={updating}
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

export default EditNotificationForm;
