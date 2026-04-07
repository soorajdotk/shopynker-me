import { Plus } from "lucide-react";
import { forwardRef } from "react";

const AddFormButton = forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { text: string }>(({ text, ...props }, ref) => {
  return (
    <div ref={ref} {...props} className="flex gap-2 py-3 px-4 rounded-md bg-[#014075] text-[#F9F9F9] items-center justify-center cursor-pointer">
      <Plus />
      <span className="text-nowrap ">{text}</span>
    </div>
  );
});

export default AddFormButton;