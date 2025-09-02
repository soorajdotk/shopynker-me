import React from "react";
import SheetWrapper from "../ui/SheetWrapper";
import { SquarePen, Trash } from "lucide-react";
import ConfirmationBox from "../ui/ConfirmationBox";

interface ItemActionProps {
  text: string;
  Delete: () => void;
  onClick: () => void;
  editForm: React.ReactNode;
}

const ItemActions: React.FC<ItemActionProps> = ({
  text,
  Delete,
  onClick,
  editForm,
}) => {
  return (
    <div className="flex gap-2 select-none">
      <div
        className="border-[#0000004D] border-2 cursor-pointer rounded-lg w-full text-center text-sm flex items-center justify-center hover:bg-[#F2F2F2] active:bg-[#d4d0d0]"
        onClick={onClick}
      >
        {text}
      </div>
      <SheetWrapper
        trigger={
          <div className="border-[#00000043] border-2 cursor-pointer rounded-lg p-2 hover:bg-[#F2F2F2] active:bg-[#d4d0d0]">
            <SquarePen className="size-4" />
          </div>
        }
        title="Edit Product"
        children={editForm}
        side="bottom"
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
