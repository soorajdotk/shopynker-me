import * as yup from "yup";
import { PHONE_REGEX } from "@/utils/regex";
import type { RegisterType } from "../types/RegisterType";
import { toNullIfEmpty } from "@/utils/transform";
import type { UpdateType } from "../types/UpdateType";

export const UpdateSchema: yup.ObjectSchema<UpdateType> = yup.object({
  profileImage: yup.mixed<File>().nullable().optional(),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(PHONE_REGEX, "Invalid phone number"),
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().optional().nullable().transform(toNullIfEmpty),
  username: yup.string().required("Username is required"),
  email: yup
    .string()
    .optional()
    .email("Invalid email")
    .nullable()
    .transform(toNullIfEmpty),
});
