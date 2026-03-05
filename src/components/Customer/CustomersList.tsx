import CustomerItem from "./CustomerItem";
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
    <div className="pt-10 px-10 pb-25 max-md:p-4 max-md:pb-25 max-sm:p-2 max-sm:pb-25">
     <div className="flex flex-wrap justify-between items-center pb-4 gap-4">
  <h2 className="text-xl font-semibold">Followers</h2>

  <div className="flex items-center gap-4 max-sm:w-full">
    <SheetWrapper
      title="Add New User"
      side="bottom"
      trigger={
        <button className="bg-[#2563EB] rounded-md flex items-center gap-2 text-white px-8 py-2.5 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95 max-sm:w-full">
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
