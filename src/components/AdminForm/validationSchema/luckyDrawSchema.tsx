import * as yup from "yup";

export const luckyDrawSchema = yup.object({
  title: yup.string().required("Title is required"),
  description: yup.string().optional(),
  startAt: yup.string().required("Start date is required"),
  endAt: yup.string().required("End date is required"),
  coverImage: yup
    .mixed<File>()
    .nullable()
    .optional(),
});
