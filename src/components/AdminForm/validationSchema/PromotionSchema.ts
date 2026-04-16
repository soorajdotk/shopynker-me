import * as yup from "yup";

export const promotionSchema = yup.object().shape({
    sortOrder: yup.number().optional().nullable(),
    description: yup.string().optional().nullable(),
    redirectUrl: yup.string().url("Must be a valid URL").optional().nullable(),
    promotionImage: yup.mixed<File>().required("Promotion image is required"),
});
