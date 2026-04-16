export interface PromotionDataType {
    id: number;
    imageUrl: string;
    description?: string;
    redirectUrl?: string;
    sortOrder?: number;
    createdAt?: string;
    updatedAt?: string;
}

export interface PromotionFormType {
    promotionImage: File | null;
    sortOrder?: number;
    description?: string;
    redirectUrl?: string;
}
