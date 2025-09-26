import { TIME_REGEX } from "@/utils/regex";
import * as yup from "yup";


export const openTimeSchema = yup.object().shape({
  timings: yup.array().of(
    yup.object().shape({
      dayOfWeek: yup.number().min(0).max(6).required(),
      openTime: yup
        .string()
        .matches(TIME_REGEX, "Invalid time format (HH:MM or HH:MM:SS)")
        .when("isClosedToday", {
          is: false,
          then: (schema) => schema.required("Opening time required"),
          otherwise: (schema) => schema.notRequired(),
        }),
      closeTime: yup
        .string()
        .matches(TIME_REGEX, "Invalid time format (HH:MM or HH:MM:SS)")
        .when("isClosedToday", {
          is: false,
          then: (schema) => schema.required("Closing time required"),
          otherwise: (schema) => schema.notRequired(),
        }),
      isClosedToday: yup.boolean().required(),
    })
  ),
});