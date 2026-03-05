import {
  createBadge,
  updateBadge,
  deleteBadge,
} from "@/services/admin/badge_api";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useBadgeAction = () => {
  const queryClient = useQueryClient();

  // Create Badge
  const createMutation = useMutation({
    mutationFn: (data: FormData) => createBadge(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminBadge"] });
      toast.success("Badge created successfully 🎉");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Failed to create badge";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Update Badge
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: FormData }) =>
      updateBadge(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminBadge"] });
      toast.success("Badge updated ✨");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Failed to update badge";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Delete Badge
  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteBadge(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminBadge"] });
      toast.success("Badge deleted 🗑️");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message = err.response?.data?.message || "Failed to delete badge";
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

    update: updateMutation.mutate,
    updating: updateMutation.isPending,
    updated: updateMutation.isSuccess,

    remove: deleteMutation.mutate,
    removing: deleteMutation.isPending,
    removed: deleteMutation.isSuccess,
  };
};

export default useBadgeAction;
