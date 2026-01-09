import SheetWrapper from "../ui/SheetWrapper";
import ConfirmationBox from "../ui/ConfirmationBox";
import AddRewardForm from "../AdminForm/AddRewardForm";
import type { LuckyDrawDataType } from "./LuckyDrawType";
import useLuckyDrawAction from "@/hooks/useLuckyDrawAction";
import { ShoppingBag, SquarePen, Trash2, Dices, Crown } from "lucide-react";

export default function WeeklyLuckyDrawCard({
  data,
}: {
  data: LuckyDrawDataType;
}) {
  const { remove, removing, draw, drawing, drawn } = useLuckyDrawAction();

  const handleDelete = (id: number) => {
    remove(id);
  };

  return (
    <div className="bg-white p-5 rounded-lg flex justify-between flex-col gap-2">
      <div className="flex flex-col gap-5">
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
          <p className="text-lg font-semibold truncate">{data.title}</p>
          <p className="text-[13px] text-[#374151]">{data.description}</p>
        </div>

        <div className="text-[13px] text-[#374151] grid grid-cols-2 gap-2 ">
          <div>
            <span>Criteria:</span>{" "}
            <span className="font-medium">Earn coins</span>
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

        <span
          className={`${
            data.winner
              ? "bg-[#E2FFD8] text-[#478132]"
              : "bg-blue-100 text-blue-700"
          } text-sm px-3 py-1 rounded-full w-fit text-center`}
        >
          {data.winner ? "Completed" : "Ongoing"}
        </span>
      </div>

      {data.winnerId ? (
        <div className="w-full items-center flex gap-2 justify-center bg-gray-300 p-3 rounded-2xl">
          <div className="flex items-center gap-2">
            <Crown /> <span>Winner</span>
          </div>
          <div className="bg-[#252525] rounded-full px-5 py-2">
            <span className="text-white">{data.winner?.username}</span>
          </div>
        </div>
      ) : (
        <button
          className="w-full flex items-center justify-center gap-2 rounded-full bg-black/90 py-2 text-white cursor-pointer active:bg-black hover:bg-black/70"
          onClick={() => draw(data.id)}
          disabled={drawing || drawn}
        >
          <Dices />
          Draw
        </button>
      )}
    </div>
  );
}
