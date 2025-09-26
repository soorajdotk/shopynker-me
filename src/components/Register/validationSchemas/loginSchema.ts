import * as yup from "yup";
import { PHONE_REGEX } from "@/utils/regex";
import type { LoginType } from "../types/LoginType";

export const loginSchema: yup.ObjectSchema<LoginType> = yup.object({
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(PHONE_REGEX, "Invalid phone number"),
  password: yup.string().required("Password is required"),
});
