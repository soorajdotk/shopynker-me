import * as Yup from "yup";
import { LOCATION_REGEX, PHONE_REGEX } from "@/utils/regex";
import type { UpdateShopFormType } from "../types/ShopFormData";
import { toNullIfEmpty } from "@/utils/transform";

export const updateShopSchema: Yup.ObjectSchema<UpdateShopFormType> =
  Yup.object({
    profileImage: Yup.mixed<File>().nullable().optional(),
    name: Yup.string().nullable().optional(),
    username: Yup.string().nullable().optional(),
    phone: Yup.string()
      .nullable()
      .optional()
      .test("phone", "Invalid Indian phone number", function (value) {
        if (value === null || value === undefined) return true;
        return PHONE_REGEX.test(value);
      }),
    categories: Yup.array()
      .of(Yup.number().positive().integer().required())
      .min(1, "At least one category is required")
      .required("Categories are required"),
    location: Yup.string()
      .nullable()
      .optional()
      .test("location", "Invalid lat,long format", function (value) {
        if (value === null || value === undefined) return true;
        return LOCATION_REGEX.test(value);
      }),
    whatsapp: Yup.string()
      .optional()
      .matches(PHONE_REGEX, "Invalid WhatsApp number")
      .nullable()
      .transform(toNullIfEmpty),
    email: Yup.string()
      .optional()
      .email("Invalid email")
      .nullable()
      .transform(toNullIfEmpty),
    landmark: Yup.string().optional().nullable().transform(toNullIfEmpty),
    website: Yup.string().optional().nullable().transform(toNullIfEmpty),
    gstNumber: Yup.string().optional().nullable().transform(toNullIfEmpty),
    about: Yup.string().optional().nullable().transform(toNullIfEmpty),
    district: Yup.string().optional().nullable().transform(toNullIfEmpty),
    constituency: Yup.string().optional().nullable().transform(toNullIfEmpty),
    address: Yup.string().optional().nullable().transform(toNullIfEmpty),
    unit: Yup.string().optional().nullable().transform(toNullIfEmpty),
    bio: Yup.string().optional().nullable().transform(toNullIfEmpty),
    facebook: Yup.string().optional().nullable().transform(toNullIfEmpty),
    instagram: Yup.string().optional().nullable().transform(toNullIfEmpty),
    iframe: Yup.string().optional().nullable().transform(toNullIfEmpty),
  });
