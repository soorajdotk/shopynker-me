import React, { forwardRef } from "react";
import { Plus } from "lucide-react";

export interface AddOfferBtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

const AddOfferBtn = forwardRef<HTMLButtonElement, AddOfferBtnProps>(
  ({ className = "", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={`bg-[#ffffff] text-[#6B6B6B] flex gap-3 items-center p-2 rounded-md justify-center select-none cursor-pointer border border-[#E6ECF2] active:scale-95 px-5 h-full ${className}`}
        {...props}
      >
        <Plus className="w-5 shrink-0" />
        <span className="font-medium text-nowrap">Create reward</span>
      </button>
    );
  }
);

AddOfferBtn.displayName = "AddOfferBtn";

export default AddOfferBtn;