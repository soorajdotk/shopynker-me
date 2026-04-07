// import UserCard from "./UserCard";
// import InputBox from "../ui/InputBox";
// import { SheetClose } from "../ui/sheet";
// import { useRef, useState } from "react";
// import { useForm } from "react-hook-form";
// import SearchBar from "../Search/SearchBar";
// import { useQuery } from "@tanstack/react-query";
// import SelectedUserCard from "./SelectedUserCard";
// import { DollarSign, Loader } from "lucide-react";
// import { yupResolver } from "@hookform/resolvers/yup";
// import type { AssignCoinType } from "./type/AssignCoinType";
// import { assignCoin, getUserList } from "@/services/shop/coin_api";
// import { assignCoinSchema } from "./validationSchema/assignCoinSchema";
// import AddUser from "../Add User/AddUser";
// import SheetWrapper from "../ui/SheetWrapper";

// const USER_COUNT_LIMIT = 10;
// const USER_PAGE_LIMIT = 1;

// interface UserItem {
//   id: number;
//   publicId: string;
//   firstName: string;
//   lastName: string | null;
//   username: string;
//   createdBy: number | null;
//   phone: string;
//   email: string;
//   profileImage: string | null;
//   referenceCode: string | null;
//   isActive: boolean;
//   deletedAt: string | null;
// }

// const AssignCoin = () => {
//   const [search, setSearch] = useState<string>("");
//   const page = USER_PAGE_LIMIT;
//   const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

//   const closeRef = useRef<HTMLButtonElement>(null);

//   const { data, isLoading, isError } = useQuery({
//     queryKey: ["customers", search, USER_COUNT_LIMIT, page],
//     queryFn: () => getUserList({ limit: USER_COUNT_LIMIT, page, search }),
//   });

//   const {
//     reset,
//     register,
//     setValue,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<AssignCoinType>({
//     resolver: yupResolver(assignCoinSchema),
//     mode: "onChange",
//   });

//   const handleUserSelect = (user: UserItem) => {
//     setSelectedUser(user);
//     setValue("userPublicId", user.publicId, { shouldValidate: true });
//   };

//   const handleClearSelection = () => {
//     setSelectedUser(null);
//     reset();
//   };

//   const onSubmit = async (formData: AssignCoinType) => {
//     const res = await assignCoin(formData);

//     if (res === 201) {
//       closeRef.current?.click();
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="flex flex-col gap-2 w-full px-2 pb-2"
//     >
//       {!selectedUser ? (
//         <>
//           <SearchBar
//             placeholder="Search or select a customer"
//             onSearch={(query: string) => {
//               setSearch(query);
//             }}
//           />

//           <div className="flex-1 min-h-0">
//             <div
//               style={{ scrollbarWidth: "none" }}
//               className="flex flex-col gap-1 h-full overflow-y-auto rounded-lg p-1"
//             >
//               {isLoading ? (
//                 <div className="flex items-center justify-center h-20 text-gray-500">
//                   <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
//                   <span className="ml-2">Loading customers...</span>
//                 </div>
//               ) : isError ? (
//                 <div className="flex items-center justify-center h-20 text-red-500">
//                   Error loading customers
//                 </div>
//               ) : data?.data?.length === 0 ? (
//                 <div className="flex items-center justify-center h-20 text-gray-500">
//                   No customers found







//                   <div className="flex items-center gap-4 max-sm:w-full">
//     <SheetWrapper
//       title="Add New User"
//       side="bottom"
//       trigger={
//         <button className="bg-[#2563EB] rounded-md flex items-center gap-2 text-white px-8 py-2.5 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95 max-sm:w-full">
//           Add User
//         </button>
//       }
//       children={<AddUser />}
//     />
//   </div>





//                 </div>
//               ) : (
//                 data?.data.map((user: UserItem) => (
//                   <UserCard user={user} onSelect={handleUserSelect} />
//                 ))
//               )}
//             </div>
//           </div>
//         </>
//       ) : (
//         <>
//           <SelectedUserCard
//             onClear={handleClearSelection}
//             user={selectedUser}
//           />

//           <div className="my-5">
//             <InputBox
//               label="Purchase Amount (Optional)"
//               type="number"
//               inputName="purchaseAmount"
//               register={register}
//               required={false}
//               errors={errors}
//               placeholder="Price"
//               icon={DollarSign}
//             />
//           </div>

//           <SheetClose asChild>
//             <button ref={closeRef} className="hidden" />
//           </SheetClose>

//           <button
//             type="submit"
//             className="bg-[#2563EB] z-40 rounded-md flex items-center gap-2 text-[#fff]  self-center p-3 w-full justify-center select-none cursor-pointer"
//           >
//             <Loader />
//             <span>Assign Coin</span>
//           </button>
//         </>
//       )}
//     </form>
//   );
// };

// export default AssignCoin;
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
import AddUser from "../Add User/AddUser";
import SheetWrapper from "../ui/SheetWrapper";

const USER_COUNT_LIMIT = 10;
const USER_PAGE_LIMIT = 1;

export interface UserItem {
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

export interface AssignCoinProps {
  preSelectedUser?: UserItem;
}

const AssignCoin: React.FC<AssignCoinProps> = ({ preSelectedUser }) => {
  const [search, setSearch] = useState<string>("");
  const page = USER_PAGE_LIMIT;
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(preSelectedUser || null);

  const closeRef = useRef<HTMLButtonElement>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customers", search, USER_COUNT_LIMIT, page],
    queryFn: () =>
      getUserList({
        limit: USER_COUNT_LIMIT,
        page,
        search,
      }),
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
          {/* Search Bar */}
          <SearchBar
            placeholder="Search or select a customer"
            onSearch={(query: string) => setSearch(query)}
          />

          {/* Customer List */}
          <div className="flex-1 min-h-0">
            <div
              style={{ scrollbarWidth: "none" }}
              className="flex flex-col gap-1 h-full overflow-y-auto rounded-lg p-1"
            >
              {isLoading ? (
                <div className="flex items-center justify-center h-20 text-gray-500">
                  <Loader className="animate-spin h-6 w-6 text-blue-600" />
                  <span className="ml-2">Loading customers...</span>
                </div>
              ) : isError ? (
                <div className="flex items-center justify-center h-20 text-red-500">
                  Error loading customers
                </div>
              ) : data?.data?.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-32 text-gray-500 gap-3">
                  <span>No customers found</span>

                  <SheetWrapper
                    title="Add New User"
                    side="bottom"
                    trigger={
                      <button
                        type="button"
                        className="bg-[#2563EB] rounded-md flex items-center gap-2 text-white px-8 py-2.5 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95"
                      >
                        Add User
                      </button>
                    }
                  >
                    <AddUser phoneNumber={search} />
                  </SheetWrapper>
                </div>
              ) : (
                data?.data.map((user: UserItem) => (
                  <UserCard
                    key={user.publicId}
                    user={user}
                    onSelect={handleUserSelect}
                  />
                ))
              )}
            </div>
          </div>
        </>
      ) : (
        <>
          {/* Selected User */}
          <SelectedUserCard
            user={selectedUser}
            onClear={handleClearSelection}
          />

          {/* Purchase Amount */}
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

          {/* Hidden Sheet Close Button */}
          <SheetClose asChild>
            <button ref={closeRef} className="hidden" />
          </SheetClose>

          {/* Assign Coin Button */}
          <button
            type="submit"
            className="bg-[#2563EB] z-40 rounded-md flex items-center gap-2 text-white self-center p-3 w-full justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors"
          >
            <Loader className="animate-spin h-4 w-4" />
            <span>Assign Coin</span>
          </button>
        </>
      )}
    </form>
  );
};

export default AssignCoin;