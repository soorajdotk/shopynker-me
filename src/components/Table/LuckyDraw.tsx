import { useState } from "react";
import SheetWrapper from "../ui/SheetWrapper";
import { useQuery } from "@tanstack/react-query";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddRewardForm from "../AdminForm/AddRewardForm";
import { getLuckyDraw } from "@/services/admin/lucky_draw_api";
import WeeklyLuckyDrawCard from "../LuckyDrawCard/WeeklyLuckyDrawCard";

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

const LuckyDraw = () => {
  const [search, setSearch] = useState("");

  const {
    data: LuckyDrawData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["AdminLuckyDraw", search],
    queryFn: () => getLuckyDraw(),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Lucky Draw</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add New Reward"
          trigger={<AddFormButton text={"Add New Reward"} />}
          children={<AddRewardForm />}
          className="bg-[#F9F9F9]"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {LuckyDrawData.map((item: LuckyDraw) => (
          <WeeklyLuckyDrawCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default LuckyDraw;
