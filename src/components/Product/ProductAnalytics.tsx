import { useState } from "react";
import AnalyticBox from "./AnalyticBox";
import { ChevronDown, ChevronUp, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const ProductAnalytics = () => {
  const [expanded, setExpanded] = useState<boolean>(true);
  const navigate = useNavigate();
  const toggleExpanded = () => setExpanded(!expanded);

  return (
    <div className="flex flex-col select-none p-10 max-md:p-4 max-sm:p-2">
      <div className="flex justify-between items-center">
        <div className="flex items-start gap-5">
      <ChevronLeft className="cursor-pointer" onClick={() => navigate(-1)} />
        <h2 className="text-black text-xl font-semibold mb-3 ">Analytics</h2>
        </div>
        {expanded ? (
          <ChevronUp className="cursor-pointer" onClick={toggleExpanded} />
        ) : (
          <ChevronDown className="cursor-pointer" onClick={toggleExpanded} />
        )}
      </div>

      {/* Collapsible section */}
      <div
        className={`transition-all duration-300 overflow-hidden ${
          expanded ? "max-h-[500px]" : "max-h-0"
        }`}
      >
        <div className="grid grid-cols-4 gap-4 max-sm:gap-2 w-full py-2">
          <AnalyticBox text="Total products" count={12458} />
          <AnalyticBox text="In stock" count={12458} />
          <AnalyticBox text="Total favourites" count={12458} />
          <AnalyticBox text="Avg rating" count={12458} />
        </div>
      </div>
    </div>
  );
};

export default ProductAnalytics;
