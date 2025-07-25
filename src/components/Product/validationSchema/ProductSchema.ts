import * as yup from "yup";
import type { ProductFormData } from "../types/ProductFormData";
import { toNullIfEmpty } from "@/utils/transform";

export const productSchema: yup.ObjectSchema<ProductFormData> = yup.object({
  name: yup.string().required("Name is required"),

  categoryId: yup
    .number()
    .typeError("Category ID must be a number")
    .integer("Category ID must be an integer")
    .required("Category ID is required"),

  subCategoryId: yup
    .number()
    .transform(toNullIfEmpty)
    .typeError("Subcategory ID must be a number")
    .integer("Subcategory ID must be an integer")
    .nullable()
    .optional(),

  stock: yup
    .number()
    .transform(toNullIfEmpty)
    .typeError("Stock must be a number")
    .integer("Stock must be an integer")
    .min(0, "Stock cannot be negative")
    .nullable()
    .optional(),

  description: yup.string().optional().nullable().transform(toNullIfEmpty),

  price: yup
    .number()
    .typeError("Price must be a number")
    .min(0, "Price cannot be negative")
    .required("Price is required"),

  offerPrice: yup
    .number()
    .optional()
    .nullable()
    .transform(toNullIfEmpty)
    .typeError("Offer price must be a number")
    .min(0, "Offer price cannot be negative")
    .when("price", (price, schema) =>
      typeof price === "number"
        ? schema.max(price - 1, "Offer price must be less than the price")
        : schema
    ),

  images: yup
    .array()
    .of(yup.mixed<File>().defined())
    .nullable()
    .optional()
    .max(4, "You can upload up to 4 images only"),
});
