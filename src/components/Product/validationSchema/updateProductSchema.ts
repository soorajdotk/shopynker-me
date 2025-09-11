import * as yup from "yup";
import type { UpdateProductType } from "../types/ProductFormData";
import { toNullIfEmpty, toNumber } from "@/utils/transform";

export const updateProductSchema: yup.ObjectSchema<UpdateProductType> =
  yup.object({
    stock: yup
      .number()
      .transform(toNumber)
      .typeError("Stock must be a number")
      .integer("Stock must be an integer")
      .min(0, "Stock cannot be negative")
      .nullable()
      .optional(),

    description: yup.string().optional().nullable().transform(toNullIfEmpty),

    price: yup
      .number()
      .transform(toNumber)
      .typeError("Price must be a number")
      .min(0, "Price cannot be negative")
      .nullable()
      .optional(),

    offerPrice: yup
      .number()
      .transform(toNumber)
      .typeError("Offer price must be a number")
      .min(0, "Offer price cannot be negative")
      .optional()
      .nullable()
      .when("price", (price, schema) =>
        typeof price === "number"
          ? schema.max(price - 1, "Offer price must be less than the price")
          : schema
      ),
  });
