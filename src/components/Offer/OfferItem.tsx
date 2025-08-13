import ActiveDot from "../ui/ActiveDot";
import { useAuth } from "@/context/AuthContext";
import ItemActions from "../Product/ItemActions";
import { career_img } from "@/constants/ImageExport";
import { formatToYYYYMMDD } from "@/utils/formatDate";
import useOfferActions from "@/hooks/useOfferActions";

interface OfferItemProps {
  id: number;
  title: string;
  description?: string | null;
  requiredCoins: number;
  maxRedeem: number;
  validFrom?: string | null;
  validTo?: string | null;
  coverImage?: string | null;
  isActive: boolean;
}

const OfferItem = ({ offer }: { offer: OfferItemProps }) => {
  const { user } = useAuth();
  const { remove, removing, statusUpdate, statusUpdating } = useOfferActions();

  const handleStatusChange = () => {
    if (statusUpdating) return;
    statusUpdate({
      shopId: user.publicId,
      isActive: !offer.isActive,
      rewardId: offer.id,
    });
  };

  const handleDelete = () => {
    if (removing) return;
    remove({
      rewardId: offer.id,
      shopId: user.publicId,
    });
  };

  return (
    <div className="flex flex-col bg-[#fff] p-2 gap-2 w-full rounded-md  border border-gray-100">
      <div className="flex flex-col  bg-[#F3F4F6] relative rounded-md">
        <div className="flex">
          <div className="flex flex-col gap-2 p-3 text-sm w-full">
            <span className="font-medium text-base">{offer.title}</span>

            <p className="text-sm">{offer.description}</p>
          </div>
          <img
            src={offer.coverImage || career_img}
            className="w-28 h-28 rounded-md"
            alt={`${offer.title} image`}
          />
        </div>

        <div className="grid grid-cols-2 gap-3 p-2 w-full text-sm">
          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Reward Type:</span>
            <span className="font-semibold">Free Item</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Redemptions:</span>
            <span className="font-semibold">{offer.maxRedeem}</span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Valid from:</span>
            <span className="font-semibold">
              {offer.validFrom && formatToYYYYMMDD(offer.validFrom)}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[#707070]">Valid Until:</span>
            <span className="font-semibold">
              {offer.validTo && formatToYYYYMMDD(offer.validTo)}
            </span>
          </div>
        </div>

        <ActiveDot right={false} active={offer.isActive} />
      </div>

      <ItemActions
        text={offer.isActive ? "Deactivate" : "Activate"}
        onClick={handleStatusChange}
        Delete={handleDelete}
        Edit={() => {
          console.log("edit");
        }}
      />
    </div>
  );
};

export default OfferItem;
