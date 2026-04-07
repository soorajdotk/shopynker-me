export interface ShopFormData {
  profileImage?: File | null;
  name?: string | null;
  username: string | null;
  phone: string | null;
  categories: number[];
  landmark?: string | null;
  location: string | null;
  whatsapp?: string | null;
  email?: string | null;
  website?: string | null;
  gstNumber?: string | null;
  about?: string | null;
  district?: string | null;
  constituency?: string | null;
  address?: string | null;
  unit?: string | null;
  bio?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  password: string | null;
  confirmPassword: string | null;
  iframe?: string | null;
}

export interface UpdateShopFormType {
  profileImage?: File | null | string | undefined;
  name?: string | null;
  username?: string | null;
  phone?: string | null;
  categories?: number[] | null;
  location?: string | null;
  whatsapp?: string | null;
  // email?: string | null;
  landmark?: string | null;
  website?: string | null;
  gstNumber?: string | null;
  about?: string | null;
  district?: string | null;
  constituency?: string | null;
  address?: string | null;
  unit?: string | null;
  bio?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  iframe?: string | null;


  themeLayout?: string
themePrimaryColor?: string
themeCardStyle?: string
themeFont?: string
}
