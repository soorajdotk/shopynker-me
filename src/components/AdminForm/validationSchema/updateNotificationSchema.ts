import * as yup from "yup";
import { toNumber } from "@/utils/transform";
import type { updateNotificationType } from "../types/NotificationFormType";

export const updateNotificationSchema: yup.ObjectSchema<updateNotificationType> =
  yup.object({
    userId: yup
      .number()
      .transform(toNumber)
      .typeError("User ID must be a number")
      .integer("User ID must be an integer")
      .nullable()
      .optional(),

    shopId: yup
      .number()
      .transform(toNumber)
      .typeError("Shop ID must be a number")
      .integer("Shop ID must be an integer")
      .nullable()
      .optional(),

    type: yup
      .string()
      .oneOf(
        ["offer", "product", "new_shop", "branch_opening"],
        "Invalid notification type"
      )
      .required("Type is required"),

    targetType: yup
      .string()
      .oneOf(["shop", "user", "shop_followers"], "Invalid target type")
      .required("Target type is required"),

    expiryDays: yup
      .number()
      .transform(toNumber)
      .typeError("Shop ID must be a number")
      .integer("Shop ID must be an integer")
      .nullable()
      .optional(),

    title: yup.string().required("Title is required"),
    body: yup.string().required("Description is required"),
    actionUrl: yup.string().nullable().optional(),
    isRead: yup.boolean().nullable(),
  });
