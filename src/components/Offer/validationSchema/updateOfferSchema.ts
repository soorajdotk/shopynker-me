import * as yup from "yup";
import type { UpdateOfferType } from "../type/CreateOfferType";
import { toNumber } from "@/utils/transform";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const updateOfferSchema: yup.ObjectSchema<UpdateOfferType> = yup
  .object()
  .shape({
    title: yup.string().nullable().optional(),

    description: yup.string().nullable(),

    requiredCoins: yup
      .number()
      .transform(toNumber)
      .typeError("Required coins must be a number")
      .integer("Required coins must be an integer")
      .min(0, "Required coins cannot be negative")
      .nullable()
      .optional(),

    maxRedeem: yup
      .number()
      .transform(toNumber)
      .typeError("Max redeem must be a number")
      .integer("Max redeem must be an integer")
      .min(0, "Max redeem cannot be negative")
      .nullable()
      .optional(),

    validFrom: yup
      .string()
      .nullable()
      .typeError("Valid from must be a valid date"),
    validTo: yup.string().nullable().typeError("Valid to must be a valid date"),

    coverImage: yup
      .mixed<File>()
      .nullable()
      .optional()
      .test("fileSize", "File size must be less than 5 MB", (value) => {
        if (!value) return true;
        return value.size <= MAX_FILE_SIZE;
      }),
  });
