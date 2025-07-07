import { ArrowDownWideNarrow } from "lucide-react";

const SortButton = () => {
  return (
    <div className="bg-[#F9F9F9] w-full py-2 px-4 rounded-md justify-between items-center flex text-sm">
      <p>Sort</p>
      <ArrowDownWideNarrow className="text-[#0000004D] w-4" />
    </div>
  );
};

export default SortButton;
