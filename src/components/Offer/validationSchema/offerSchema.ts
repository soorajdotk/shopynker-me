import * as yup from "yup";
import type { CreateOfferType } from "../type/CreateOfferType";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const offerSchema: yup.ObjectSchema<CreateOfferType> = yup
  .object()
  .shape({
    title: yup.string().required("Title is required"),

    description: yup.string().nullable(),

    requiredCoins: yup
      .number()
      .typeError("Required coins must be a number")
      .integer("Required coins must be an integer")
      .min(0, "Required coins cannot be negative")
      .required("Required coins are required"),

    maxRedeem: yup
      .number()
      .typeError("Max redeem must be a number")
      .integer("Max redeem must be an integer")
      .min(0, "Max redeem cannot be negative")
      .required("Max redeem is required"),

    validFrom: yup
      .date()
      .typeError("Valid from must be a valid date")
      .nullable(),

    validTo: yup.date().typeError("Valid to must be a valid date").nullable(),

    coverImage: yup
      .mixed<File>()
      .nullable()
      .optional()
      .test("fileSize", "File size must be less than 5 MB", (value) => {
        if (!value) return true;
        return value.size <= MAX_FILE_SIZE;
      }),
  });
