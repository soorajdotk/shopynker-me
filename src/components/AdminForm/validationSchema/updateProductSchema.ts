import * as yup from "yup";

import { toNullIfEmpty, toNumber } from "@/utils/transform";
import type { updateProductType } from "../types/productFormType";

export const updateProductSchema: yup.ObjectSchema<updateProductType> =
  yup.object({
    name: yup.string().required("Name is required"),

    categoryId: yup.number().nullable().required("Category is required"),

    subCategoryId: yup.number().transform(toNumber).nullable().optional(),

    stock: yup
      .number()
      .transform(toNumber)
      .min(0, "Stock cannot be negative")
      .nullable()
      .optional(),

    description: yup.string().nullable().transform(toNullIfEmpty),

    price: yup
      .number()
      .typeError("Price must be a number")
      .min(0)
      .required("Price is required"),

    offerPrice: yup
      .number()
      .transform(toNumber)
      .min(0)
      .nullable()
      .optional()
      .when("price", (price, schema) =>
        typeof price === "number"
          ? schema.max(price - 1, "Offer price must be less than price")
          : schema
      ),

    images: yup
      .array()
      .of(yup.mixed<File>().required())
      .max(4, "You can upload up to 4 images")
      .optional()
      .nullable(),
  });
