import * as yup from "yup";
import { toNumber } from "@/utils/transform";
import type { ExistingProductType } from "../types/ProductFormData";

export const existingProductSchema: yup.ObjectSchema<ExistingProductType> =
  yup.object({
    productId: yup.number().required("Select a product"),

    price: yup
      .number()
      .transform(toNumber)
      .typeError("Price must be a number")
      .integer("Price must be an integer")
      .min(0, "Price cannot be negative")
      .optional(),

    offerPrice: yup
      .number()
      .transform(toNumber)
      .typeError("Offer Price must be a number")
      .integer("Offer Price must be an integer")
      .min(0, "Offer Price cannot be negative")
      .optional(),

    stock: yup
      .number()
      .transform(toNumber)
      .typeError("Stock must be a number")
      .integer("Stock must be an integer")
      .min(0, "Stock cannot be negative")
      .optional(),
  });
