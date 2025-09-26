import {
  createShop,
  deleteShop,
  editShopDetails,
} from "@/services/admin/shops_api";
import {
  deleteProduct,
  moveInStock,
  moveOutOfStock,
} from "@/services/shop/products_api";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useShopActions = () => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createShop,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminShop"] });
      toast.success("Shop created");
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
    mutationFn: editShopDetails,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminShop"] });
      toast.success("Shop updated");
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
    mutationFn: deleteShop,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["adminShop"] });
      toast.success("Shop deleted");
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

  const deleteShopProduct = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shopProducts"] });
      toast.success("Product deleted");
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

  const MoveOutStock = useMutation({
    mutationFn: moveOutOfStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shopProducts"] });
      toast.success("Product moved out of stock!");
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

  const MoveInStock = useMutation({
    mutationFn: moveInStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shopProducts"] });
      toast.success("Product moved in stock!");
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

    update: updateMutation.mutate,
    updating: updateMutation.isPending,
    updated: updateMutation.isSuccess,

    remove: deleteMutation.mutate,
    removing: deleteMutation.isPending,
    removed: deleteMutation.isSuccess,

    removeProduct: deleteShopProduct.mutate,
    removingProduct: deleteShopProduct.isPending,
    removedProduct: deleteShopProduct.isSuccess,

    moveOutOfStock: MoveOutStock.mutate,
    movedOutOfStock: MoveOutStock.isSuccess,
    movingOutOfStock: MoveOutStock.isPending,

    moveInStock: MoveInStock.mutate,
    movedInStock: MoveInStock.isSuccess,
    movingInStock: MoveInStock.isPending,
  };
};

export default useShopActions;
