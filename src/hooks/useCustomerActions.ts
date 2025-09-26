import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { addUser } from "@/services/shop/customer_api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useCustomerActions = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: addUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["customers"] });
      toast.success("New User Added");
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
    created: createMutation.isSuccess,
    creating: createMutation.isPending,
  };
};

export default useCustomerActions;
