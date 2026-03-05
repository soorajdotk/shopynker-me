import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import {
  createReward,
  deleteReward,
  updateReward,
} from "@/services/admin/reward_api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useRewardAcions = () => {
  const queryCllient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createReward,
    onSuccess: () => {
      queryCllient.invalidateQueries({ queryKey: ["AdminReward"] });
      toast.success("Reward created");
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
    mutationFn: deleteReward,
    onSuccess: () => {
      queryCllient.invalidateQueries({ queryKey: ["AdminReward"] });
      toast.success("Reward deleted");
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
    mutationFn: updateReward,
    onSuccess: () => {
      queryCllient.invalidateQueries({ queryKey: ["AdminReward"] });
      toast.success("Reward updated");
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

export default useRewardAcions;
