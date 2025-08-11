import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { createOffer } from "@/services/shop/rewards_api";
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

  return {
    create: addMutation.mutate,
    created: addMutation.isSuccess,
    creating: addMutation.isPending,
  };
};

export default useOfferActions;
