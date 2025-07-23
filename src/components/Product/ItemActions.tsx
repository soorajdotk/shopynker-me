import React from "react";
import { SquarePen, Trash } from "lucide-react";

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
        className="border-[#0000004D] border-2 cursor-pointer rounded-lg w-full text-center text-sm flex items-center justify-center"
        onClick={onClick}
      >
        {text}
      </div>
      <div
        className="border-[#00000043] border-2 cursor-pointer rounded-lg p-2 "
        onClick={Edit}
      >
        <SquarePen className="size-4" />
      </div>
      <div className="border-[#0000004D] border-2 cursor-pointer rounded-lg p-2">
        <Trash className="size-4" onClick={Delete} />
      </div>
    </div>
  );
};

export default ItemActions;
