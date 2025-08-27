import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { createCategory } from "@/services/admin/category_api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useCategoryActions = () => {
  const queryClient = useQueryClient();

  const CreateMutation = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminCategory"] });
      toast.success("Category created");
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
    create: CreateMutation.mutate,
    creating: CreateMutation.isPending,
    created: CreateMutation.isSuccess,
  };
};

export default useCategoryActions;
