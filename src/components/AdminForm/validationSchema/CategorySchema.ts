import * as yup from "yup";

export const CategorySchema = yup.object({
  name: yup.string().required("Name is required"),
  type: yup
    .string()
    .oneOf(["shop", "product", "service"], "Invalid category type")
    .required("Type is required"),
});
