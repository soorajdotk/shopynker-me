import UserCard from "./UserCard";
import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import SearchBar from "../Search/SearchBar";
import { useQuery } from "@tanstack/react-query";
import SelectedUserCard from "./SelectedUserCard";
import { DollarSign, Loader } from "lucide-react";
import { yupResolver } from "@hookform/resolvers/yup";
import type { AssignCoinType } from "./type/AssignCoinType";
import { assignCoin, getUserList } from "@/services/shop/coin_api";
import { assignCoinSchema } from "./validationSchema/assignCoinSchema";

const USER_COUNT_LIMIT = 10;
const USER_PAGE_LIMIT = 1;

interface UserItem {
  id: number;
  publicId: string;
  firstName: string;
  lastName: string | null;
  username: string;
  createdBy: number | null;
  phone: string;
  email: string;
  profileImage: string | null;
  referenceCode: string | null;
  isActive: boolean;
  deletedAt: string | null;
}

const AssignCoin = () => {
  const [search, setSearch] = useState<string>("");
  const page = USER_PAGE_LIMIT;
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  const closeRef = useRef<HTMLButtonElement>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customers", search, USER_COUNT_LIMIT, page],
    queryFn: () => getUserList({ limit: USER_COUNT_LIMIT, page, search }),
  });

  const {
    reset,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<AssignCoinType>({
    resolver: yupResolver(assignCoinSchema),
    mode: "onChange",
  });

  const handleUserSelect = (user: UserItem) => {
    setSelectedUser(user);
    setValue("userPublicId", user.publicId, { shouldValidate: true });
  };

  const handleClearSelection = () => {
    setSelectedUser(null);
    reset();
  };

  const onSubmit = async (formData: AssignCoinType) => {
    const res = await assignCoin(formData);

    if (res === 201) {
      closeRef.current?.click();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2 w-full px-2 pb-2"
    >
      {!selectedUser ? (
        <>
          <SearchBar
            placeholder="Search or select a customer"
            onSearch={(query: string) => {
              setSearch(query);
            }}
          />

          <div className="flex-1 min-h-0">
            <div
              style={{ scrollbarWidth: "none" }}
              className="flex flex-col gap-1 h-full overflow-y-auto rounded-lg p-1"
            >
              {isLoading ? (
                <div className="flex items-center justify-center h-20 text-gray-500">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                  <span className="ml-2">Loading customers...</span>
                </div>
              ) : isError ? (
                <div className="flex items-center justify-center h-20 text-red-500">
                  Error loading customers
                </div>
              ) : data?.data?.length === 0 ? (
                <div className="flex items-center justify-center h-20 text-gray-500">
                  No customers found
                </div>
              ) : (
                data?.data.map((user: UserItem) => (
                  <UserCard user={user} onSelect={handleUserSelect} />
                ))
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          <SelectedUserCard
            onClear={handleClearSelection}
            user={selectedUser}
          />

          <div className="my-5">
            <InputBox
              label="Purchase Amount (Optional)"
              type="number"
              inputName="purchaseAmount"
              register={register}
              required={false}
              errors={errors}
              placeholder="Price"
              icon={DollarSign}
            />
          </div>

          <SheetClose asChild>
            <button ref={closeRef} className="hidden" />
          </SheetClose>

          <button
            type="submit"
            className="bg-[#2563EB] z-40 rounded-md flex items-center gap-2 text-[#fff]  self-center p-3 w-full justify-center select-none cursor-pointer"
          >
            <Loader />
            <span>Assign Coin</span>
          </button>
        </>
      )}
    </form>
  );
};

export default AssignCoin;
