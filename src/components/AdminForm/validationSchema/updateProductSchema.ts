import * as yup from "yup";
import type { updateProductType } from "../types/productFormType";

export const updateProductSchema: yup.ObjectSchema<updateProductType> =
  yup.object({
    name: yup.string().required("Name is required"),
    price: yup.number().nullable().optional(),
    description: yup.string().nullable().optional(),
    categoryId: yup.number().required("Category ID is required"),
    subCategoryId: yup.number().nullable().optional(),
    image: yup.mixed<File>().nullable().optional(),
  });
