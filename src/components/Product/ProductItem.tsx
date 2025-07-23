import { useState } from "react";
import { Heart, Star } from "lucide-react";
import { career_img } from "@/constants/ImageExport";

import ItemActions from "./ItemActions";
import ActiveDot from "../ui/ActiveDot";

const ProductItem = () => {
  const [favourite, setFavorite] = useState<boolean>(false);

  return (
    <div className="flex flex-col bg-[#fff] p-2 gap-2 w-full rounded-md">
      <div className="flex  bg-[#F3F4F6] relative rounded-md">
        <img src={career_img} alt="" className="w-32 select-none rounded-md" />

        <div className="flex flex-col gap-1 p-3">
          <span className="font-medium">Product Name</span>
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
      <ItemActions
        text="Mark Out of Stock"
        onClick={() => {
          console.log("Mark Out of Stock");
        }}
        Edit={() => {
          console.log("Edit");
        }}
        Delete={() => {
          console.log("Delete");
        }}
      />
    </div>
  );
};

export default ProductItem;
