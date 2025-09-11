import type {
  CategoryFormType,
  SubCategoryFormType,
} from "../types/categoryFormType";
import * as yup from "yup";
import { toNumber } from "@/utils/transform";

export const CategorySchema: yup.ObjectSchema<CategoryFormType> = yup.object({
  name: yup.string().required("Name is required"),
  type: yup
    .string()
    .oneOf(["shop", "product", "service"], "Invalid category type")
    .required("Type is required"),
});

export const SubCategorySchema: yup.ObjectSchema<SubCategoryFormType> =
  yup.object({
    name: yup.string().required("Name is required"),
    categoryId: yup
      .number()
      .transform(toNumber)
      .typeError("Category ID must be a number")
      .integer("Category ID must be an integer")
      .required("Category ID is required"),
  });
