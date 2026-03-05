import * as yup from "yup";

export type BadgeFormData = {
  badgeName: string;
  criteria: string;
  icon?: File | null;
};

export const badgeSchema: yup.ObjectSchema<BadgeFormData>  = yup.object({
  badgeName: yup.string().required("Badge name is required"),
  criteria: yup.string().required("Criteria is required"),
  icon: yup
    .mixed<File>()
    .nullable()
    .optional(),
});
