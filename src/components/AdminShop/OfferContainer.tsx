import { ShoppingBag, Trash2 } from "lucide-react";
import ConfirmationBox from "../ui/ConfirmationBox";
import useOfferActions from "@/hooks/useOfferActions";
import type { OfferItemProps } from "../Offer/type/CreateOfferType";

const OfferContainer = ({
  offer,
  shopId,
}: {
  offer: OfferItemProps;
  shopId: string;
}) => {
  const { removeOffer } = useOfferActions();

  return (
    <div className="p-5 bg-white rounded-xl flex flex-col justify-between gap-2">
      <div className="flex justify-between w-full ">
        <ShoppingBag
          strokeWidth={1.3}
          className={`p-2 bg-[#F3F4F6] size-12 rounded-xl ${
            offer.isActive ? "text-[#3C83F6]" : "text-black"
          }`}
        />

        <ConfirmationBox
          confirmText="Delete"
          title="Delete this offer?"
          trigger={
            <Trash2
              strokeWidth={1.3}
              className="size-7 cursor-pointer hover:bg-gray-200 active:bg-gray-300 rounded-md p-1"
            />
          }
          description="Are you sure you want to delete this offer? This offer will be deleted from the shop and cannot be recovered."
          onClick={() => removeOffer({ shopId, rewardId: offer.id })}
        />
      </div>

      <div className="flex flex-col gap-1">
        <h4 className="font-semibold text-lg text-[#070707]">{offer.title}</h4>
        <span className="text-[#374151]">{offer.description}</span>
      </div>

      <div className="text-sm flex flex-col gap-1">
        <div className="flex justify-between">
          <span className="text-[#374151]">Required Coins:</span>
          <span className="text-[#363B43] font-semibold">
            {offer.requiredCoins}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#374151]">Max Redeem:</span>
          <span className="text-[#363B43] font-semibold">
            {offer.maxRedeem}
          </span>
        </div>
      </div>
    </div>
  );
};

export default OfferContainer;
