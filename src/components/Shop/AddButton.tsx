import { Plus, type LucideIcon } from "lucide-react";

const AddButton = ({
  text,
  icon: Icon = Plus,
}: {
  text: string;
  icon?: LucideIcon;
}) => {
  return (
    <div className="bg-[#2563EB] z-40 rounded-md fixed top-[85%] flex items-center gap-2 text-[#fff] w-11/12 self-center p-3 justify-center select-none cursor-pointer">
      <Icon />
      <span>{text}</span>
    </div>
  );
};

export default AddButton;
