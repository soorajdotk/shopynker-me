import { career_img } from "@/constants/ImageExport";
import ActiveDot from "../ui/ActiveDot";
import { Phone } from "lucide-react";

const CustomerItem = () => {
  return (
    <div className="flex flex-col bg-[#fff] p-2 gap-2 rounded-md">
      <div className="flex  bg-[#F3F4F6] relative rounded-md">
        <img src={career_img} alt="" className="w-32 rounded-md" />

        <div className="flex flex-col gap-2 p-3 text-sm w-full">
          <span className="font-medium text-base">Customer Name</span>
          <div className="flex items-center gap-2">
            <Phone className="size-4" />{" "}
            <span className="text-[#707070]">9234567890</span>
          </div>

          <div className="flex justify-between w-full">
            <div className="flex flex-col gap-1">
              <span className="text-[#707070]">Coins earned</span>
              <span className="font-semibold">12</span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-[#707070]">Purchase</span>
              <span className="font-semibold">12</span>
            </div>
          </div>
        </div>

        <ActiveDot active={true} />
      </div>
    </div>
  );
};

export default CustomerItem;
