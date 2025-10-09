import * as yup from "yup";
import { PHONE_REGEX } from "@/utils/regex";
import type { UserFormData } from "@/context/userAuthType";

export const userSchema: yup.ObjectSchema<UserFormData> = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().optional().nullable(),
  email: yup.string().email("Invalid email").required("Email is required"),
  username: yup.string().required("Username is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(PHONE_REGEX, "Invalid phone number"),
  profileImage: yup.mixed<File>().nullable().optional(),
});
