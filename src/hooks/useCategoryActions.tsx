import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createCategory,
  deleteCategory,
  updateCategory,
} from "@/services/admin/category_api";

const useCategoryActions = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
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

  const updateMutation = useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminCategory"] });
      toast.success("Category updated");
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

  const deleteMutation = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminCategory"] });
      toast.success("Category deleted");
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
    create: createMutation.mutate,
    creating: createMutation.isPending,
    created: createMutation.isSuccess,

    remove: deleteMutation.mutate,
    removing: deleteMutation.isPending,
    removed: deleteMutation.isSuccess,

    update: updateMutation.mutate,
    updating: updateMutation.isPending,
    updated: updateMutation.isSuccess,
  };
};

export default useCategoryActions;
