export interface ProductFormData {
  name: string;
  categoryId: number | null;
  subCategoryId?: number | null;
  stock?: number | null;
  description?: string | null;
  price: number | null;
  offerPrice?: number | null;
  images?: File[] | null;
}

export type LuckyDrawFormData = {
  title: string;
  description?: string;
  startAt: string;   // ISO string
  endAt: string;     // ISO string
  coinRequired: number;
  coverImage?: File | null;
};




export interface ExistingProductType {
  productId: number;
  price?: number;
  offerPrice?: number;
  stock?: number;
}

export interface ProductDataType {
  id: number;
  price: number | null;
}

export interface UpdateProductType {
  stock?: number | null;
  description?: string | null;
  price?: number | null;
  offerPrice?: number | null;
}

export interface ProductItemProps {
  id: number;
  name: string;
  price: number;
  offerPrice?: number | null;
  stock: number;
  description?: string | null;
  favoritedCount: number;
  cover: string | null;
}

export interface ProductGetType {
  id: number;
  name: string;
  price: number;
  offerPrice: number | null;
  stock: number;
  description: string | null;
  favoritedCount: number;
  cover: string | null;
  isFavorited: boolean;
  shopPublicId: string;
  images: string[];
}
