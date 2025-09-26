import { ShoppingBag, SquarePen, Trash2, Dices } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import AddRewardForm from "../AdminForm/AddRewardForm";
import ConfirmationBox from "../ui/ConfirmationBox";
import useLuckyDrawAction from "@/hooks/useLuckyDrawAction"; // import the hook

type LuckyDraw = {
  id: number;
  title: string;
  description: string;
  coverImage: { fileName: string } | null;
  coverImageId: string | null;
  startAt: string;
  endAt: string;
  createdBy: number;
  created_at: string;
  winner: string | null;
  winnerId: number | null;
};

type Props = {
  data: LuckyDraw;
};

export default function WeeklyLuckyDrawCard({ data }: Props) {
  const { remove, removing } = useLuckyDrawAction(); // ✅ use the hook

  // ✅ Delete handler using the hook
  const handleDelete = (id: number) => {
    remove(id);
  };

  return (
    <div className="bg-white p-5 rounded-lg flex flex-col gap-5">
      <div className="flex justify-between w-full items-center">
        <ShoppingBag color="#3C83F6" />

        <div className="flex gap-5">
          <SheetWrapper
            side="right"
            title="Edit Reward"
            trigger={<SquarePen className="cursor-pointer" />}
            children={<AddRewardForm defaultData={data} />}
            className="bg-[#F9F9F9]"
          />
          <ConfirmationBox
            trigger={
              <Trash2
                className={`cursor-pointer text-red-500 ${
                  removing ? "opacity-50 cursor-not-allowed" : ""
                }`}
              />
            }
            confirmText="Delete"
            title="Delete Lucky Draw"
            description="Are you sure you want to delete this Lucky Draw? This action cannot be undone."
            onClick={() => handleDelete(data.id)}
          />
        </div>
      </div>

      <div>
        <p className="text-lg font-semibold">{data.title}</p>
        <p className="text-[13px] text-[#374151]">{data.description}</p>
      </div>

      <div className="text-[13px] text-[#374151] grid grid-cols-2 gap-2 ">
        <div>
          <span>Criteria:</span> <span className="font-medium">Earn coins</span>
        </div>
        <div>
          <span>Start date:</span>{" "}
          <span className="font-medium">
            {new Date(data.startAt).toLocaleDateString()}
          </span>
        </div>
        <div>
          <span>Earned by:</span>{" "}
          <span className="font-medium">1,247 users</span>
        </div>
        <div>
          <span>End date:</span>{" "}
          <span className="font-medium">
            {new Date(data.endAt).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Status */}
      <div>
        <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-[13px]">
          Ongoing
        </span>
      </div>

      {/* Action button (Draw winner) */}
      <button
        className="w-full flex items-center justify-center gap-2 rounded-full bg-black/90 py-2 text-white cursor-pointer hover:bg-black/70"
      >
        <Dices />
        Draw
      </button>
    </div>
  );
}
