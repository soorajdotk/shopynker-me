import * as yup from "yup";
import { PHONE_REGEX } from "@/utils/regex";
import type { RegisterType } from "../types/RegisterType";
import { toNullIfEmpty } from "@/utils/transform";

export const registerSchema: yup.ObjectSchema<RegisterType> = yup.object({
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
  password: yup.string().required("Password is required"),
  confirmPassword: yup
    .string()
    .required("Confirm Password is required")
    .oneOf([yup.ref("password")], "Passwords must match"),
});
