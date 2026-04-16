import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { updateProduct } from "@/services/admin/products_api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useProductActions = () => {
  const queryClient = useQueryClient();

  const updateMutation = useMutation<
    any,
    Error,
    { productId: number; formData: any }
  >({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminProducts"] });
      toast.success("Product updated!");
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
    update: updateMutation.mutate,
    updating: updateMutation.isPending,
    updated: updateMutation.isSuccess,
  };
};

export default useProductActions;
