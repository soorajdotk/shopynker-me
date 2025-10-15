import type { CategoryType } from "@/types/CategoryType";

export interface CategoryFormType {
  name: string;
  type: CategoryType;
}

export interface SubCategoryFormType {
  name: string;
  categoryId: number | null;
}
