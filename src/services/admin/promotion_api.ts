import apiClient from "@/lib/apiClient";
import type { PromotionFormType } from "@/components/AdminForm/types/PromotionFormType";

const getPromotions = async () => {
    const response = await apiClient.get("/promotions");
    return response.data;
};

const createPromotion = async ({ formData }: { formData: PromotionFormType }) => {
    const response = await apiClient.post("/promotions", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return response.data;
};

const deletePromotion = async (promotionId: number) => {
    const response = await apiClient.delete(`/promotions/${promotionId}`);
    return response.data;
};

export { getPromotions, createPromotion, deletePromotion };
