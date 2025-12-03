import { Plus, type LucideIcon } from "lucide-react";

const AddButton = ({
  text,
  icon: Icon = Plus,
}: {
  text: string;
  icon?: LucideIcon;
}) => {
  return (
    <div className="z-40 flex fixed bottom-0 w-full items-center justify-center h-fit mb-15 px-2 backdrop-grayscale-0 backdrop-brightness-100 bg-gradient-to-t from-white/100 via-white/100 to-transparent ">
      <div className="bg-[#2563EB]  rounded-md  flex items-center gap-2 text-[#ffffff] w-full self-center p-3 justify-center select-none cursor-pointer ">
        <Icon />
        <span>{text}</span>
      </div>
    </div>
  );
};

export default AddButton;
