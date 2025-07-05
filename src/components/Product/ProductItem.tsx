import { career_img } from "@/constants/ImageExport";
import { Heart, SquarePen, Star, Trash } from "lucide-react";
import { useState } from "react";
import ActiveDot from "../ui/ActiveDot";

const ProductItem = () => {
  const [favourite, setFavorite] = useState<boolean>(false);

  return (
    <div className="flex flex-col bg-[#fff] p-2 gap-2 w-full rounded-md">
      <div className="flex  bg-[#F3F4F6] relative rounded-md">
        <img src={career_img} alt="" className="w-32 rounded-md" />

        <div className="flex flex-col gap-1 p-3">
          <span>Product Name</span>
          <div>
            <span className="font-semibold">&#8377; 100</span>
            <span className="text-[#00000080] ml-2 line-through">
              &#8377; 200
            </span>
          </div>

          <div className="flex gap-2 items-center">
            <span className="font-semibold">4.2</span>
            <Star className="size-[18px] text-[#F1C644]" fill="#F1C644" />
            <span>(1K+)</span>
          </div>

          <div className="flex gap-2 items-center select-none">
            <Heart
              className={`${
                favourite ? "fill-[#FF0000] text-[#FF0000]" : ""
              } size-[18px] cursor-pointer`}
              onClick={() => setFavorite(!favourite)}
            />
            <span>140</span>
          </div>
        </div>

        <ActiveDot active={true} />
      </div>
      <div className="flex gap-2 ">
        <div className="border-[#0000004D] border-2 cursor-pointer rounded-lg w-full text-center text-sm flex items-center justify-center">
          Mark Out of Stock
        </div>
        <div className="border-[#00000043] border-2 cursor-pointer rounded-lg p-2 ">
          <SquarePen className="size-4" />
        </div>
        <div className="border-[#0000004D] border-2 cursor-pointer rounded-lg p-2">
          <Trash className="size-4" />
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
