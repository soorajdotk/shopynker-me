import { Plus } from "lucide-react";

const AddButton = ({ text }: { text: string }) => {
  return (
    <div className="bg-[#2563EB] z-40 rounded-md fixed top-[85%] flex items-center gap-2 text-[#fff] w-11/12 self-center p-3 justify-center select-none cursor-pointer">
      <Plus />
      <span>{text}</span>
    </div>
  );
};

export default AddButton;
