import {
  createLuckyDraw,
  editLuckyDraw,
  deleteLuckyDraw,
  drawWinnder,
} from "@/services/admin/lucky_draw_api";
import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";

const useLuckyDrawAction = () => {
  const queryClient = useQueryClient();

  // Create Lucky Draw
  const createMutation = useMutation({
    mutationFn: (data: FormData) => createLuckyDraw(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminLuckyDraw"] });
      toast.success("Lucky Draw created successfully 🎉");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message =
          err.response?.data?.message || "Failed to create Lucky Draw";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Update Lucky Draw
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: FormData }) =>
      editLuckyDraw(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminLuckyDraw"] });
      toast.success("Lucky Draw updated");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message =
          err.response?.data?.message || "Failed to update Lucky Draw";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  // Delete Lucky Draw
  const deleteMutation = useMutation({
    mutationFn: (id: number) => deleteLuckyDraw(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["AdminLuckyDraw"] });
      toast.success("Lucky Draw deleted 🗑️");
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message =
          err.response?.data?.message || "Failed to delete Lucky Draw";
        toast.error(message);
      } else {
        toast.error("An unknown error occurred");
      }
    },
  });

  const drawMutation = useMutation({
    mutationFn: (id: number) => drawWinnder(id),
    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["AdminLuckyDraw"] });
      toast.success(res.message);
    },
    onError: (err) => {
      if (isAxiosError(err)) {
        const message =
          err.response?.data?.message || "Failed to delete Lucky Draw";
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

    draw: drawMutation.mutate,
    drawing: drawMutation.isPending,
    drawn: drawMutation.isSuccess,
  };
};

export default useLuckyDrawAction;
