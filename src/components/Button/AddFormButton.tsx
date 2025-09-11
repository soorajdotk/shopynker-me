import { Plus } from "lucide-react";

const AddFormButton = ({ text }: { text: string }) => {
  return (
    <div className="flex gap-2 py-3 px-4 rounded-md bg-[#014075] text-[#F9F9F9] items-center justify-center cursor-pointer">
      <Plus />
      <span className="text-nowrap ">{text}</span>
    </div>
  );
};

export default AddFormButton;
