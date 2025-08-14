import { Plus } from "lucide-react";

const AddOfferBtn = () => {
  return (
    <div className="bg-[#ffffff] text-[#6B6B6B] flex gap-3 items-center p-2 rounded-md justify-center select-none w-11/12 self-center place-content-center active:scale-95">
      <Plus className="w-5" />
      <span className="font-medium">Create Offer</span>
    </div>
  );
};

export default AddOfferBtn;
