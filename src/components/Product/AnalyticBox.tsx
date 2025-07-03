import type React from "react";

interface AnalyticBoxProps {
  text: string;
  count: number;
}

const AnalyticBox: React.FC<AnalyticBoxProps> = ({ text, count }) => {
  return (
    <div className="border-[#D5D5D5] border-2 max-sm:p-3 rounded-xl p-5 flex flex-col gap-1 w-full">
      <span className="text-[#00000080] text-sm">{text}</span>
      <span className="font-semibold text-2xl max-sm:text-xl">{count}</span>
    </div>
  );
};

export default AnalyticBox;
