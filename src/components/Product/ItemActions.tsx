import React from "react";
import { SquarePen, Trash } from "lucide-react";
import ConfirmationBox from "../ui/ConfirmationBox";

interface ItemActionProps {
  text: string;
  onClick: () => void;
  Edit: () => void;
  Delete: () => void;
}

const ItemActions: React.FC<ItemActionProps> = ({
  text,
  onClick,
  Edit,
  Delete,
}) => {
  return (
    <div className="flex gap-2 select-none">
      <div
        className="border-[#0000004D] border-2 cursor-pointer rounded-lg w-full text-center text-sm flex items-center justify-center hover:bg-[#F2F2F2] active:bg-[#d4d0d0]"
        onClick={onClick}
      >
        {text}
      </div>
      <div
        className="border-[#00000043] border-2 cursor-pointer rounded-lg p-2 hover:bg-[#F2F2F2] active:bg-[#d4d0d0]"
        onClick={Edit}
      >
        <SquarePen className="size-4" />
      </div>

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
