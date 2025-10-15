export type CategoryType = "shop" | "product" | "service";

export interface ApiCategory {
  id: number;
  name: string;
  type: string;
  subCategories: {
    name: string;
  }[];
}

export interface ApiSubCategory {
  id: number;
  name: string;
  categoryId: number;
  category: {
    name: string;
  };
}

export interface Option {
  value: number;
  label: string;
}
