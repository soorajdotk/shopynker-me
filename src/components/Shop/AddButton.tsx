import { Plus, type LucideIcon } from "lucide-react";

const AddButton = ({
  text,
  icon: Icon = Plus,
}: {
  text: string;
  icon?: LucideIcon;
}) => {
  return (
    <div className="bg-[#2563EB] rounded-md inline-flex items-center gap-1 text-white px-10 py-2 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95">
  <Icon className="w-4 h-4" />
  <span className="font-medium whitespace-nowrap">{text}</span>
</div>
  );
};

export default AddButton;
