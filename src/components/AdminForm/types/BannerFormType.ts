export interface BannerFormType {
  bannerImage: File | null;
  sortOrder?: number | null;
  description?: string | null;
  redirectUrl?: string | null;
}

export interface BannerDataType {
  id: number;
  imageUrl: string;
  sortOrder?: number | null;
  description?: string | null;
  redirectUrl?: string | null;
}
