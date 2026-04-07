import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, Plus, Bell, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SheetWrapper from "@/components/ui/SheetWrapper";
import AssignCoin, { type UserItem } from "@/components/Coin/AssignCoin";
import { getUserList } from "@/services/shop/coin_api";
import AddUser from "@/components/Add User/AddUser";

const AssignCoinsPage = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const handleSearch = (value: string) => {
    setSearch(value);
    clearTimeout((window as any).__assignCoinSearchTimer);
    (window as any).__assignCoinSearchTimer = setTimeout(() => {
      setDebouncedSearch(value);
    }, 500);
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["customers", debouncedSearch, 10, 1], // Fixed generic pagination for this view
    queryFn: () =>
      getUserList({
        limit: 10,
        page: 1,
        search: debouncedSearch,
      }),
  });

  const users: UserItem[] = data?.data || [];
  const totalUsers = data?.total || data?.meta?.total || users.length;

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F8F9FB] p-6 sm:p-10 relative pb-32">
      {/* Header section (just to match UI if needed, but ShopLayout might have its own header. Assuming ShopLayout wrapper) */}
      <div className="flex items-center justify-between mb-8 xl:hidden">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 -ml-2 rounded-full hover:bg-gray-200 transition-colors"
        >
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
        <span className="font-semibold text-blue-700 text-lg">Merchant Sanctuary</span>
        <Bell className="w-5 h-5 text-gray-700" />
      </div>

      <div className="text-center mb-8 pt-4">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Assign Coins</h1>
        <p className="text-sm text-gray-600">
          Select a customer to reward with loyalty credits.
        </p>
      </div>

      {/* Search Bar */}
      <div className="flex bg-[#EAECEF] rounded-xl items-center px-4 py-3.5 mb-8">
        <Search className="w-5 h-5 text-gray-500 mr-3 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="flex-1 bg-transparent outline-none text-sm placeholder:text-gray-500"
          placeholder="Search by name, handle"
        />
        <span className="text-[#2563EB] font-semibold text-sm ml-2 cursor-pointer hover:underline shrink-0">
          Filters
        </span>
      </div>

      {/* Active Customers List */}
      <div className="bg-[#F3F4F6] rounded-3xl p-4 sm:p-6 mb-8">
        <div className="flex justify-between items-center mb-6 px-1">
          <span className="text-xs font-bold text-gray-500 tracking-widest uppercase">
            Active Customers
          </span>
          <span className="text-xs font-semibold bg-blue-100/80 text-blue-600 px-3 py-1 rounded-full">
            {totalUsers} Total
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
          {isLoading ? (
            <div className="flex justify-center py-10">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : isError ? (
            <div className="col-span-full text-center py-10 text-red-500 text-sm">
              Failed to load customers
            </div>
          // ) : users.length === 0 ? (
          //   <div className="text-center py-10 text-gray-500 text-sm">
          //     No customers found
          //   </div>
          ) : data?.data?.length === 0 ? (
  <div className="col-span-full flex flex-col items-center justify-center h-40 text-gray-500 gap-4 py-6">
    {/* Icon */}
    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
      <Search className="w-6 h-6 text-gray-400" />
    </div>

    {/* Message */}
    <div className="text-center">
      <p className="text-sm font-semibold text-gray-700">No customer found</p>
      <p className="text-xs text-gray-400 mt-1">
        "{search}" isn't registered yet.
      </p>
    </div>

    {/* Add User Button */}
    <SheetWrapper
      title="Add New User"
      side="bottom"
      trigger={
        <button
          type="button"
          className="flex items-center gap-2 bg-[#2563EB] text-white text-sm font-medium px-6 py-2.5 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add "{search || 'New Customer'}"
        </button>
      }
    >
      <AddUser phoneNumber={search} />
    </SheetWrapper>
  </div>
          ) : (
            users.map((user) => {
              // Extract initials
              const firstInit = user.firstName ? user.firstName.charAt(0).toUpperCase() : "?";
              const lastInit = user.lastName ? user.lastName.charAt(0).toUpperCase() : "";
              const initials = `${firstInit}${lastInit}`;

              return (
               <div
  key={user.publicId}
  className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow"
>
  {/* Avatar */}
  <div className="relative shrink-0">
    {user.profileImage ? (
      <img
        src={user.profileImage}
        alt={user.firstName}
        className="w-12 h-12 rounded-xl object-cover"
      />
    ) : (
      <div className="w-12 h-12 rounded-xl bg-teal-800 flex items-center justify-center text-white font-medium">
        {initials}
      </div>
    )}
    {user.isActive && (
      <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
    )}
  </div>

  {/* Name — min-w-0 + truncate stops it from pushing the button */}
  <div className="flex-1 min-w-0">
    <h3 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
      {user.firstName} {user.lastName || ""}
    </h3>
    <p className="text-xs text-gray-500 truncate">@{user.username}</p>
  </div>

  {/* + Button — shrink-0 keeps it fixed size always */}
  <SheetWrapper
    side="bottom"
    title={`Assign Coins to ${user.firstName}`}
    trigger={
      <div className="shrink-0 w-8 h-8 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center hover:bg-blue-100 transition-colors cursor-pointer">
        <Plus className="w-4 h-4 text-blue-600" />
      </div>
    }
  >
    <AssignCoin preSelectedUser={user} />
  </SheetWrapper>
</div>
              );
            })
          )}
        </div>
      </div>

      {/* Fixed Bottom Action */}
      <div className=" p-6 bg-gradient-to-t from-[#F8F9FB] via-[#F8F9FB] to-transparent pointer-events-none flex flex-col items-center">
        <button className="pointer-events-auto w-full max-w-md mx-auto bg-[#0047FF] hover:bg-blue-700 active:scale-95 transition-all text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-500/30 text-sm">
          Assign Bulk Rewards
        </button>
        <span className="pointer-events-auto mt-3 text-[10px] font-bold tracking-widest text-gray-500 uppercase">
          Select up to 50 customers
        </span>
      </div>
    </div>
  );
};

export default AssignCoinsPage;
