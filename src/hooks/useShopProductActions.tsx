import {
  addProduct,
  moveInStock,
  deleteProduct,
  moveOutOfStock,
  addExistingProductToShop,
} from "@/services/shop/products_api";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useShopProductActions = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: addExistingProductToShop,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product added successfully!");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const addNewMutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product added successfully!");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Application deleted successfully!");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const MoveOutStock = useMutation({
    mutationFn: moveOutOfStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product moved out of stock!");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  const MoveInStock = useMutation({
    mutationFn: moveInStock,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product moved in stock!");
    },

    onError: (error) => {
      toast.error(error.message);
    },
  });

  return {
    create: addMutation.mutate,
    created: addMutation.isSuccess,
    creating: addMutation.isPending,

    createNew: addNewMutation.mutate,
    createdNew: addNewMutation.isSuccess,
    creatingNew: addNewMutation.isPending,

    remove: deleteMutation.mutate,
    removed: deleteMutation.isSuccess,
    removing: deleteMutation.isPending,

    moveOutOfStock: MoveOutStock.mutate,
    movedOutOfStock: MoveOutStock.isSuccess,
    movingOutOfStock: MoveOutStock.isPending,

    moveInStock: MoveInStock.mutate,
    movedInStock: MoveInStock.isSuccess,
    movingInStock: MoveInStock.isPending,
  };
};
