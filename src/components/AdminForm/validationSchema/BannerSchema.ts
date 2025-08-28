import * as yup from "yup";
import type { BannerFormType } from "../types/BannerFormType";
import { toNullIfEmpty, toNumber } from "@/utils/transform";

export const bannerSchema: yup.ObjectSchema<BannerFormType> = yup.object({
  bannerImage: yup.mixed<File>().required("Image is required"),
  sortOrder: yup
    .number()
    .transform(toNumber)
    .typeError("Sort order must be a number")
    .integer("Sort order must be an integer")
    .min(0, "Sort order cannot be negative")
    .nullable()
    .optional(),

  description: yup.string().optional().nullable().transform(toNullIfEmpty),

  redirectUrl: yup.string().optional().nullable().transform(toNullIfEmpty),
});
