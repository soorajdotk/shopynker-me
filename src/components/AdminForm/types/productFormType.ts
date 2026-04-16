export interface ProductDetailType {
  name: string;
  description: string | null;
  price: number;
  category: string;
  categoryId: number;
  subCategory: string | null;
  subCategoryId: number | null;
  image: string[] | null;
}

export interface updateProductType {
  name: string;
  description?: string | null;
  price?: number | null;
  categoryId: number | null;
  subCategoryId?: number | null;
  image?: File | null | string | undefined;
}
