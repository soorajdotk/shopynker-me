export interface CreateOfferType {
  title: string;
  description?: string | null;
  requiredCoins: number;
  maxRedeem: number;
  validFrom?: Date | null;
  validTo?: Date | null;
  coverImage?: File | null;
}

export interface UpdateOfferType {
  title?: string | null;
  description?: string | null;
  requiredCoins?: number | null;
  maxRedeem?: number | null;
  validFrom?: string | null; 
  validTo?: string | null;   
  coverImage?: File | null;
}

export interface OfferItemProps {
  id: number;
  title: string;
  description?: string | null;
  requiredCoins: number;
  maxRedeem: number;
  validFrom?: string | null;
  validTo?: string | null;
  coverImage?: string | null;
  isActive: boolean;
}
