import * as yup from "yup";
import { toNumber } from "@/utils/transform";
import type { AssignCoinType } from "../type/AssignCoinType";

export const assignCoinSchema: yup.ObjectSchema<AssignCoinType> = yup.object({
  userPublicId: yup.string().required("User ID is required"),
  purchaseAmount: yup
    .number()
    .transform(toNumber)
    .typeError("Amount must be a number")
    .integer("Amount must be an integer")
    .min(0, "Amount cannot be negative")
    .optional(),
});
