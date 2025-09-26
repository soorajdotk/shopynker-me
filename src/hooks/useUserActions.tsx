import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUser } from "@/services/admin/user_api";
import apiClient from "@/lib/apiClient";

const useUserActions = () => {
  const queryClient = useQueryClient();

  // --------------------
  // Create User
  // --------------------
  const createMutation = useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await apiClient.post("/users", formData);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminUsers"] });
      toast.success("User added successfully");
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
  // Delete User
  // --------------------
  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminUsers"] });
      toast.success("User deleted successfully");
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
    // create user
    create: createMutation.mutate,
    creating: createMutation.isPending,
    created: createMutation.isSuccess,

    // delete user
    remove: deleteMutation.mutate,
    removing: deleteMutation.isPending,
    removed: deleteMutation.isSuccess,
  };
};

export default useUserActions;
