import {
  AlertDialog,
  AlertDialogTitle,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogContent,
  AlertDialogTrigger,
  AlertDialogDescription,
} from "@/components/ui/alert-dialog";
import React from "react";
import ActiveDot from "../ui/ActiveDot";
import SheetWrapper from "../ui/SheetWrapper";
import { SquarePen, Trash } from "lucide-react";
import ConfirmationBox from "../ui/ConfirmationBox";

interface ItemActionProps {
  inStock: boolean;
  text: string;
  name: string;
  title: string;
  coverImage: string;
  Delete: () => void;
  onClick: () => void;
  editForm: React.ReactNode;
  side?: "left" | "right" | "top" | "bottom";
}

const ItemActions: React.FC<ItemActionProps> = ({
  inStock,
  title,
  name,
  text,
  coverImage,
  Delete,
  onClick,
  editForm,
  side = "right",
}) => {
  return (
    <div className="flex gap-2 select-none">
      <AlertDialog>
        <AlertDialogTrigger className="border-[#0000004D]  border-2 cursor-pointer rounded-lg w-full text-center text-sm flex items-center justify-center hover:bg-[#F2F2F2] active:bg-[#d4d0d0]">
          {text}
        </AlertDialogTrigger>
        <AlertDialogContent className="bg-[#fff]">
          <AlertDialogHeader>
            <AlertDialogTitle>{title}</AlertDialogTitle>
            <div className="flex flex-col bg-[#fff] p-2 w-full rounded-md">
              <div className="flex  bg-[#F3F4F6] relative rounded-md">
                <img
                  src={coverImage}
                  alt={name ? `${name} image` : "Product image"}
                  className="w-36 h-24 object-cover select-none rounded-md"
                />

                <div className="flex flex-col gap-1 p-3">
                  <span className="font-medium">{name}</span>
                </div>

                <ActiveDot active={inStock} />
              </div>
            </div>
            <AlertDialogDescription></AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex items-center justify-end flex-row -mt-4">
            <AlertDialogCancel className="outline-none text-[#939393] border-none shadow-none cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="outline-none text-[#2563EB] border-none shadow-none cursor-pointer"
              onClick={onClick}
            >
              Yes
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <SheetWrapper
        trigger={
          <div className="border-[#00000043] border-2 cursor-pointer rounded-lg p-2 hover:bg-[#F2F2F2] active:bg-[#d4d0d0]">
            <SquarePen className="size-4" />
          </div>
        }
        title="Edit Product"
        children={editForm}
        side={side}
      />

      <ConfirmationBox
        trigger={
          <div className="border-[#0000004D] border-2 cursor-pointer rounded-lg p-2 hover:bg-[#F2F2F2] active:bg-[#d4d0d0]">
            <Trash className="size-4" />
          </div>
        }
        confirmText="Delete"
        title="Delete Product"
        description="Are you sure you want to delete this product? This action cannot be undone."
        onClick={Delete}
      />
    </div>
  );
};

export default ItemActions;
