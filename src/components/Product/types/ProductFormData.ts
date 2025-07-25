export interface ProductFormData {
  name: string ;
  categoryId: number | null;
  subCategoryId?: number | null;
  stock?: number | null;
  description?: string | null;
  price: number | null;
  offerPrice?: number | null;
  images?: File[] | null;
}
