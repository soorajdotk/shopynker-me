import * as Yup from "yup";
import { LOCATION_REGEX, PHONE_REGEX } from "@/utils/regex";
import type { UpdateShopFormType } from "../types/ShopFormData";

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
    location: Yup.string()
      .nullable()
      .optional()
      .test("location", "Invalid lat,long format", function (value) {
        if (value === null || value === undefined) return true;
        return LOCATION_REGEX.test(value);
      }),
    whatsapp: Yup.string()
      .nullable()
      .optional()
      .test("whatsapp", "Invalid WhatsApp number", function (value) {
        if (value === null || value === undefined) return true;
        return PHONE_REGEX.test(value);
      }),
    // email: Yup.string()
    //   .nullable()
    //   .optional()
    //   .test("email", "Invalid email", function (value) {
    //     if (value === null || value === undefined) return true;
    //     return Yup.string().email().isValidSync(value);
    //   }),
    landmark: Yup.string().nullable().optional(),
    website: Yup.string().nullable().optional(),
    gstNumber: Yup.string().nullable().optional(),
    about: Yup.string().nullable().optional(),
    district: Yup.string().nullable().optional(),
    constituency: Yup.string().nullable().optional(),
    address: Yup.string().nullable().optional(),
    unit: Yup.string().nullable().optional(),
    bio: Yup.string().nullable().optional(),
    facebook: Yup.string().nullable().optional(),
    instagram: Yup.string().nullable().optional(),
    iframe: Yup.string().nullable().optional(),
    categories: Yup.array().of(Yup.number().positive().integer().required()),
  });
