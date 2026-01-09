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
  categoryId: number | null;
  subCategoryId?: number | null;
  stock?: number | null;
  description?: string | null;
  price: number | null;
  offerPrice?: number | null;
  images?: File[] | null;
}
