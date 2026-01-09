import { useState } from "react";
import SheetWrapper from "../ui/SheetWrapper";
import { useQuery } from "@tanstack/react-query";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddRewardForm from "../AdminForm/AddRewardForm";
import { getLuckyDraw } from "@/services/admin/lucky_draw_api";
import WeeklyLuckyDrawCard from "../LuckyDrawCard/WeeklyLuckyDrawCard";
import type { LuckyDrawDataType } from "../LuckyDrawCard/LuckyDrawType";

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
  console.log(LuckyDrawData)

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

      <>
        {LuckyDrawData.length > 0 ? (
          <div className="grid grid-cols-3 gap-4">
            {LuckyDrawData.map((item: LuckyDrawDataType) => (
              <WeeklyLuckyDrawCard key={item.id} data={item} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center">No LuckyDraw</div>
        )}
      </>
    </div>
  );
};

export default LuckyDraw;
