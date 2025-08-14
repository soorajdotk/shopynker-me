export interface CreateOfferType {
  title: string;
  description?: string | null;
  requiredCoins: number;
  maxRedeem: number;
  validFrom?: Date | null;
  validTo?: Date | null;
  coverImage?: File | null;
}
