import {
  createOffer,
  deleteOffer,
  updateOffer,
  updateOfferStatus,
} from "@/services/shop/rewards_api";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useOfferActions = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: createOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
      toast.success("New offer created");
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
    mutationFn: deleteOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
      toast.success("Offer deleted");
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


  const deleteByAdminMutation = useMutation({
    mutationFn: deleteOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shopOffers"] });
      toast.success("Offer deleted");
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

  const updateStatusMutation = useMutation({
    mutationFn: updateOfferStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
      toast.success("Offer updated");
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
    mutationFn: updateOffer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offers"] });
      toast.success("Offer updated");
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
    create: addMutation.mutate,
    created: addMutation.isSuccess,
    creating: addMutation.isPending,

    remove: deleteMutation.mutate,
    removed: deleteMutation.isSuccess,
    removing: deleteMutation.isPending,

    statusUpdate: updateStatusMutation.mutate,
    statusUpdated: updateStatusMutation.isSuccess,
    statusUpdating: updateStatusMutation.isPending,

    update: updateMutation.mutate,
    updated: updateMutation.isSuccess,
    updating: updateMutation.isPending,

    removeOffer: deleteByAdminMutation.mutate,
    removedOffer: deleteByAdminMutation.isSuccess,
    removingOffer: deleteByAdminMutation.isPending
  };
};

export default useOfferActions;
