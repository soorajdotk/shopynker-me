import * as yup from "yup";
import type { addUserType } from "./addUserType";
import { PHONE_REGEX } from "@/utils/regex";

export const addUserSchema: yup.ObjectSchema<addUserType> = yup.object({
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(PHONE_REGEX, "Invalid phone number"),
  firstName: yup.string().required("First name is required"),
});
