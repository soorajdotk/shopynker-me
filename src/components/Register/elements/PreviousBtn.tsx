import React from "react";

interface PreviousBtnProps {
  onPreviousClick: () => void;
}

const PreviousBtn: React.FC<PreviousBtnProps> = ({ onPreviousClick }) => {
  return (
    <div
      className="text-[#0000004D] border-2 border-[#0000004D] py-2 px-4 rounded-md text-center max-sm:text-sm cursor-pointer select-none"
      onClick={onPreviousClick}
    >
      Previous
    </div>
  );
};

export default PreviousBtn;
