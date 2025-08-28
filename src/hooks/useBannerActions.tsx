import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBanner, deleteBanner } from "@/services/admin/banner_api";

const useBannerActions = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createBanner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminBanner"] });
      toast.success("Banner Added");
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
    mutationFn: deleteBanner,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminBanner"] });
      toast.success("Banner deleted");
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
  };
};

export default useBannerActions;
