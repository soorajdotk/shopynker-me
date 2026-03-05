import React from "react";

interface NextBtnProps {
  onNextClick: () => void;
}

const NextBtn: React.FC<NextBtnProps> = ({ onNextClick }) => {
  return (
    <div
      className="text-[#fff] bg-[#2563EB] py-2 px-4 rounded-md text-center cursor-pointer select-none max-sm:text-sm"
      onClick={onNextClick}
    >
      Next
    </div>
  );
};

export default NextBtn;
