import { ChevronDown, Locate } from "lucide-react";

const SelectLocation = () => {
  return (
    <div className="flex gap-2 items-center px-1 py-1">
      <Locate />
      <span className="text-sm pr-5">Mahe, Kannur </span>
      <ChevronDown className="" />
    </div>
  );
};

export default SelectLocation;
