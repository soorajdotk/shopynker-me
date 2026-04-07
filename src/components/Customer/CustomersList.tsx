import CustomerItem from "./CustomerItem";
import { Search, Plus } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import AddUser from "../Add User/AddUser";
import CustomerProfile from "./CustomerProfile";
import ErrorRefetch from "../Error/ErrorRefetch";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getFollowersList } from "@/services/shop/customer_api";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";
import { useInfiniteScrollObserver } from "@/hooks/useInfiniteScrollObserver";
import type { CustomerType } from "./CustomerDataType";

const CustomersList = () => {
  const {
    data,
    isLoading,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetching,
  } = useInfiniteQuery({
    queryKey: ["products"],
    queryFn: ({ pageParam = 1 }) =>
      getFollowersList({
        limit: 10,
        page: pageParam,
        search: "",
      }),
    getNextPageParam: (lastPage) => {
      const totalPages = Math.ceil(lastPage.total / lastPage.limit);
      return lastPage.page < totalPages ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000,
  });

  const lastElementRef = useInfiniteScrollObserver({
    fetchNextPage,
    hasNextPage: !!hasNextPage,
    isFetchingNextPage,
    isLoading,
  });

  return (
    <div className="flex flex-col w-full p-4 sm:p-6 lg:p-8 pb-24">
      <div className="flex flex-col sm:flex-row justify-between items-center pb-6 gap-4 w-full">
        {/* Search Bar */}
        <div className="relative w-full sm:max-w-sm">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-full text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-sm transition-all"
            placeholder="Search customers..."
          />
        </div>

        <div className="w-full sm:w-auto">
          <SheetWrapper
            title="Add New User"
            side="bottom"
            trigger={
              <button className="bg-[#2563EB] hover:bg-blue-700 rounded-full flex items-center gap-2 text-white px-8 py-3 text-sm font-bold justify-center select-none cursor-pointer transition-colors active:scale-95 w-full sm:w-auto shadow-sm shadow-blue-200">
                <Plus className="w-5 h-5" strokeWidth={2.5} />
                Add User
              </button>
            }
            children={<AddUser />}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        {isError ? (
          <ErrorRefetch message="Something went wrong" onClick={refetch} />
        ) : isLoading ? (
          <ProductItemSkeleton />
        ) : (
          data?.pages.map((page, pageIndex) =>
            page.data.map((customer: CustomerType, customerIndex: number) => {
              const isLastItem =
                pageIndex === data.pages.length - 1 &&
                customerIndex === page.data.length - 1;

              return (
                <SheetWrapper
                  key={customer.publicId}
                  trigger={
                    <CustomerItem
                      customer={customer}
                      ref={isLastItem ? lastElementRef : null}
                    />
                  }
                  children={<CustomerProfile customer={customer} />}
                  title="Profile"
                  side="bottom"
                  className="bg-[#F9FAFB] gap-0"
                />
              );
            })
          )
        )}
      </div>

      {
        <div className="flex justify-center items-center">
          {isFetching && <p>Loading...</p>}
        </div>
      }
    </div>
  );
};

export default CustomersList;
