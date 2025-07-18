export interface ProductFormData {
  name: string | null;
  categoryId: number | null;
  subCategoryId?: number | null;
  stock?: number | null;
  description?: string | null;
  price: number | null;
  offerPrice?: number | null;
}
