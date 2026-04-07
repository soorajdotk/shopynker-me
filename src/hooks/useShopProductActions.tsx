import {
  addProduct,
  moveInStock,
  deleteProduct,
  moveOutOfStock,
  addExistingProductToShop,
  updateProduct,
} from "@/services/shop/products_api";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const remove = async (productId: number, shopId: string) => {
  await deleteProduct(productId, shopId);
};

export const useShopProductActions = () => {
  const queryClient = useQueryClient();

  const addMutation = useMutation({
    mutationFn: addExistingProductToShop,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });

      toast.success("Product added successfully!");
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

  const addNewMutation = useMutation({
    mutationFn: addProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["AdminProducts"] });
      toast.success("Product added successfully!");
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

  // In useShopProductActions.ts
const deleteMutation = useMutation({
  mutationFn: ({ productId, shopId }: { productId: number; shopId: string }) =>
    deleteProduct(productId, shopId),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ["products"] });
    queryClient.invalidateQueries({ queryKey: ["AdminProducts"] });
    toast.success("Product deleted successfully!");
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
      queryClient.invalidateQueries({ queryKey: ["products"] });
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
      queryClient.invalidateQueries({ queryKey: ["products"] });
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

  const updateMutaton = useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast.success("Product updated successfully!");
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

    update: updateMutaton.mutate,
    updated: updateMutaton.isSuccess,
    updating: updateMutaton.isPending,
  };
};
