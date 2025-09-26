import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getBadge } from "@/services/admin/badge_api";
import SheetWrapper from "../ui/SheetWrapper";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";

import AddBadgeForm from "../AdminForm/AddBadgeForm";
import BadgeCard from "../Badge/BadgeCard";


type Badge = {
  id: number;
  badgeName: string;
  criteria: string;
  icon: string | null;
};

const Badge = () => {
  const [search, setSearch] = useState("");

  const {
    data: BadgeData,
    isLoading,
    isError,
    error,
  } = useQuery<Badge[]>({
    queryKey: ["AdminBadge"],
    queryFn: () => getBadge(),
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {(error as Error).message}</p>;

  const filtered = BadgeData?.filter((b) =>
    b.badgeName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Customer Loyalty Badge System</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => setSearch(query)}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add New Badge"
          trigger={<AddFormButton text={"Create New Badge"} />}
          children={<AddBadgeForm />}
          className="bg-[#F9F9F9]"
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {filtered?.map((item) => (
          <BadgeCard key={item.id} data={item} />
        ))}
      </div>
    </div>
  );
};

export default Badge;
