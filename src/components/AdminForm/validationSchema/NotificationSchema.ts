import * as yup from "yup";
import { toNumber } from "@/utils/transform";
import type { NotificationFormType } from "../types/NotificationFormType";

export const notificationSchema: yup.ObjectSchema<NotificationFormType> =
  yup.object({
    userId: yup
      .number()
      .transform(toNumber)
      .nullable()
      .when("targetType", {
        is: (targetType: string) => targetType === "user",
        then: (schema) =>
          schema.required("Select a user to send the notification to"),
        otherwise: (schema) => schema.optional(),
      }),

    shopId: yup
      .number()
      .transform(toNumber)
      .nullable()
      .when("targetType", {
        is: (targetType: string) => targetType === "shop",
        then: (schema) =>
          schema.required("Select a shop to send the notification to"),
        otherwise: (schema) => schema.optional(),
      }),
      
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
  });
