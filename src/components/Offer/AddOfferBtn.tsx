import { Plus } from "lucide-react";

const AddOfferBtn = () => {
  return (
    <div className="bg-[#ffffff] text-[#6B6B6B] flex gap-3 items-center p-2 rounded-md justify-center select-none w-[90vw] self-center place-content-center active:scale-95 px-10 ">
      <Plus className="w-5 shrink-0" />
      <span className="font-medium text-nowrap">Create Offer</span>
    </div>
  );
};

export default AddOfferBtn;
