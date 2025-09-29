import * as Yup from "yup";
import { toNullIfEmpty } from "@/utils/transform";
import type { ShopFormData } from "../types/ShopFormData";
import { LOCATION_REGEX, PHONE_REGEX } from "@/utils/regex";

export const shopSchema: Yup.ObjectSchema<ShopFormData> = Yup.object({
  profileImage: Yup.mixed<File>().nullable().optional(),

  name: Yup.string().required("Name is required"),
  username: Yup.string().required("Username is required"),
  phone: Yup.string()
    .required("Phone number is required")
    .matches(PHONE_REGEX, "Invalid phone number"),
  categories: Yup.array()
    .of(Yup.number().positive().integer().required())
    .min(1, "At least one category is required")
    .required("Categories are required"),
  location: Yup.string()
    .required("Location is required")
    .matches(LOCATION_REGEX, "Invalid lat,long format"),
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
  password: Yup.string().required("Password is required"),
  confirmPassword: Yup.string()
    .required("Confirm Password is required")
    .oneOf([Yup.ref("password")], "Passwords must match"),
  iframe: Yup.string().optional().nullable().transform(toNullIfEmpty),
});
