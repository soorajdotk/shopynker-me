import * as yup from "yup";
import type { RewardFormType } from "../types/rewardFormType";

export const rewardSchema: yup.ObjectSchema<RewardFormType> = yup.object({
  name: yup.string().required("Name is required"),
  description: yup.string().nullable().optional(),
  coinsRequired: yup
    .number()
    .integer("Coins required must be an integer")
    .min(0, "Coins required cannot be negative")
    .required("Number of coin to redeem is required"),

  rewardIcon: yup.mixed<File>().nullable().optional(),
});
