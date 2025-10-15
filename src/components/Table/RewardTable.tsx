import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import TableMessage from "./TableMessage";
import ImageName from "./elements/ImageName";
import EditButton from "../Button/EditButton";
import SheetWrapper from "../ui/SheetWrapper";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import AddFormButton from "../Button/AddFormButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AdminSearchBar from "../Search/AdminSearchBar";
import useRewardAcions from "@/hooks/useRewardAcions";
import AddUserReward from "../AdminForm/AddUserReward";
import { getRewards } from "@/services/admin/reward_api";
import EditUserRewardForm from "../AdminForm/EditUserRewardForm";
import type { RewardType } from "../AdminForm/types/rewardFormType";

const RewardTable = () => {
  const [search, setSearch] = useState("");
  const { remove } = useRewardAcions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminReward", search],
    queryFn: () => getRewards(),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Reward Management</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add New Product"
          trigger={<AddFormButton text={"Add Reward"} />}
          children={<AddUserReward />}
          className="bg-[#F9F9F9]"
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Coins Required</TableHead>
            <TableHead className="text-right pr-10">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isError ? (
            <TableMessage
              message={error.message}
              colSpan={4}
              className={"text-red-500"}
            />
          ) : isLoading || isFetching ? (
            <TableMessage message="Fetching rewards..." colSpan={4} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No rewards found" colSpan={4} />
          ) : (
            data?.data.map((item: RewardType) => (
              <TableRow key={item.id}>
                <TableCell>
                  <ImageName url={item.icon || ""} text={item.name} />
                </TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>{item.coinsRequired}</TableCell>

                <TableCell className="justify-end flex gap-1">
                  <SheetWrapper
                    side="right"
                    title="Edit Shop"
                    trigger={<EditButton />}
                    children={<EditUserRewardForm reward={item} />}
                    className="bg-[#F9F9F9]"
                  />

                  <ConfirmationBox
                    trigger={<DeleteButton />}
                    confirmText="Delete"
                    title="Delete Category"
                    description="Are you sure you want to delete this category? This action cannot be undone."
                    onClick={() => {
                      remove(item.id);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default RewardTable;
