import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPromotion, deletePromotion } from "@/services/admin/promotion_api";
import type { PromotionFormType } from "@/components/AdminForm/types/PromotionFormType";

const usePromotionActions = () => {
    const queryClient = useQueryClient();

    // --------------------
    // Create Promotion
    // --------------------
    const createMutation = useMutation({
        mutationFn: (formData: { formData: PromotionFormType }) => createPromotion(formData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["AdminPromotions"] });
            toast.success("Promotion added successfully");
        },
        onError: (err) => {
            if (isAxiosError(err)) {
                const message = err.response?.data?.message || "Something went wrong";
                toast.error(message);
            } else {
                toast.error("An unknown error occurred");
            }
        },
    });

    // --------------------
    // Delete Promotion
    // --------------------
    const deleteMutation = useMutation({
        mutationFn: (id: number) => deletePromotion(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["AdminPromotions"] });
            toast.success("Promotion deleted successfully");
        },
        onError: (err) => {
            if (isAxiosError(err)) {
                const message = err.response?.data?.message || "Something went wrong";
                toast.error(message);
            } else {
                toast.error("An unknown error occurred");
            }
        },
    });

    return {
        // create promotion
        create: createMutation.mutate,
        creating: createMutation.isPending,
        created: createMutation.isSuccess,

        // delete promotion
        remove: deleteMutation.mutate,
        removing: deleteMutation.isPending,
        removed: deleteMutation.isSuccess,
    };
};

export default usePromotionActions;
