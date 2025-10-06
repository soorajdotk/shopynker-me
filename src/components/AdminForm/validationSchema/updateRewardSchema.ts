import * as yup from "yup";
import type { UpdateRewardFormType } from "../types/rewardFormType";

export const updateRewardSchema: yup.ObjectSchema<UpdateRewardFormType> =
  yup.object({
    name: yup.string().required("Name is required"),
    description: yup.string().nullable().optional(),
    coinsRequired: yup
      .number()
      .integer("Coins required must be an integer")
      .min(0, "Coins required cannot be negative")
      .nullable()
      .optional(),

    rewardIcon: yup.mixed<File>().nullable().optional(),
  });
