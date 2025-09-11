import * as Yup from "yup";
import type { UpdateShopFormType } from "../types/ShopFormData";
import { LOCATION_REGEX, PHONE_REGEX } from "@/utils/regex";
import { toUndefinedIFEmpty } from "@/utils/transform";

export const updateShopSchema: Yup.ObjectSchema<UpdateShopFormType> =
  Yup.object({
    profileImage: Yup.mixed<File>().transform(toUndefinedIFEmpty).optional(),
    name: Yup.string().optional().transform(toUndefinedIFEmpty),
    username: Yup.string().optional().transform(toUndefinedIFEmpty),
    phone: Yup.string()
      .optional()
      .transform(toUndefinedIFEmpty)
      .matches(PHONE_REGEX, "Invalid Indian phone number"),
    location: Yup.string()
      .optional()
      .transform(toUndefinedIFEmpty)
      .matches(LOCATION_REGEX, "Invalid lat,long format"),
    whatsapp: Yup.string()
      .optional()
      .transform(toUndefinedIFEmpty)
      .matches(PHONE_REGEX, "Invalid WhatsApp number"),
    email: Yup.string()
      .optional()
      .email("Invalid email")
      .transform(toUndefinedIFEmpty),
    website: Yup.string().optional().transform(toUndefinedIFEmpty),
    gstNumber: Yup.string().optional().transform(toUndefinedIFEmpty),
    about: Yup.string().optional().transform(toUndefinedIFEmpty),
    district: Yup.string().optional().transform(toUndefinedIFEmpty),
    constituency: Yup.string().optional().transform(toUndefinedIFEmpty),
    address: Yup.string().optional().transform(toUndefinedIFEmpty),
    unit: Yup.string().optional().transform(toUndefinedIFEmpty),
    bio: Yup.string().optional().transform(toUndefinedIFEmpty),
    facebook: Yup.string().optional().transform(toUndefinedIFEmpty),
    instagram: Yup.string().optional().transform(toUndefinedIFEmpty),
    iframe: Yup.string().optional().transform(toUndefinedIFEmpty),
  });
