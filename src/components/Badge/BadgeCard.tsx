import { Award, SquarePen, Trash2 } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import ConfirmationBox from "../ui/ConfirmationBox";
import AddBadgeForm from "../AdminForm/AddBadgeForm";
import useBadgeAction from "@/hooks/useBadgeAction";

type Badge = {
  id: number;
  badgeName: string;
  criteria: string;
  icon: string | null;
};

type Props = {
  data: Badge;
};

export default function BadgeCard({ data }: Props) {
  const { remove } = useBadgeAction();

  return (
    <div className="bg-white p-5 rounded-lg flex flex-col gap-5 shadow">
      <div className="flex justify-between w-full items-center">
        {data.icon ? (
          <img
            src={data.icon}
            alt={data.badgeName}
            className="w-10 h-10 object-contain"
          />
        ) : (
          <Award color="#3C83F6" size={32} />
        )}

        <div className="flex gap-4">
          <SheetWrapper
            side="right"
            title="Edit Badge"
            trigger={<SquarePen className="cursor-pointer" />}
            children={<AddBadgeForm defaultData={data} />}
            className="bg-[#F9F9F9]"
          />

          <ConfirmationBox
            trigger={<Trash2 className="cursor-pointer text-red-500" />}
            confirmText="Delete"
            title="Delete Badge"
            description="Are you sure you want to delete this badge? This action cannot be undone."
            onClick={() => remove(data.id)}
          />
        </div>
      </div>

      <div>
        <p className="text-lg font-semibold">{data.badgeName}</p>
        <p className="text-sm text-gray-600">{data.criteria}</p>
      </div>

      
      <div className="text-[13px] text-[#374151] grid grid-row-2 gap-2 ">
        <div>
          <span>Criteria:</span> <span className="font-medium">Earn coins</span>
        </div>
        <div>
          <span>Earned by:</span>{" "}
          <span className="font-medium">1,247 users</span>
        </div>
      </div>

    </div>
  );
}
