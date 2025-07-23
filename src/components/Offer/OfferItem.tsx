import ItemActions from "../Product/ItemActions";
import ActiveDot from "../ui/ActiveDot";
import { career_img } from "@/constants/ImageExport";

const OfferItem = () => {
  return (
    <div className="flex flex-col bg-[#fff] p-2 gap-2 w-full rounded-md">
      <div className="flex flex-col  bg-[#F3F4F6] relative rounded-md">
        <div className="flex">
          <div className="flex flex-col gap-2 p-3 text-sm w-full">
            <span className="font-medium text-base">Customer Name</span>

            <p className="text-sm">
              Collect 10 coins in June and and claim a free biscuit pack
            </p>
          </div>
          <img src={career_img} className="w-28 h-28 rounded-md" alt="" />
        </div>

        <div className="grid grid-cols-2 p-2 w-full text-sm">
          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Reward Type:</span>
            <span className="font-semibold">Free Item</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Reward:</span>
            <span className="font-semibold">Parle-G Biscut</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Valid Until:</span>
            <span className="font-semibold">12-10-2025</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Redemptions:</span>
            <span className="font-semibold">12</span>
          </div>
        </div>

        <ActiveDot right={false} active={true} />
      </div>

      <ItemActions
        text="Deactivate"
        onClick={() => {
          console.log("deactivate");
        }}
        Delete={() => {
          console.log("delete");
        }}
        Edit={() => {
          console.log("edit");
        }}
      />
    </div>
  );
};

export default OfferItem;
