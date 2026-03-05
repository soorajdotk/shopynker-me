import type { ApiCategory, ApiSubCategory, Option } from "@/types/CategoryType";

const toCategoryOptions = (data?: ApiCategory[]): Option[] =>
  data?.map((cat) => ({
    value: cat.id,
    label: cat.name,
  })) ?? [];

const toSubCategoryOptions = (data?: ApiSubCategory[]): Option[] =>
  data?.map((cat) => ({
    value: cat.id,
    label: cat.name,
  })) ?? [];

export { toCategoryOptions, toSubCategoryOptions };
