import CustomerItem from "./CustomerItem";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getFollowersList } from "@/services/shop/customer_api";
import { useInfiniteScrollObserver } from "@/hooks/useInfiniteScrollObserver";
import ErrorRefetch from "../Error/ErrorRefetch";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";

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

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold pb-4">Followers</h2>
      <div className="flex flex-col gap-2">
        {isError ? (
          <ErrorRefetch
            message="Something went wrong"
            onClick={refetch}
          />
        ) : isLoading ? (
          <ProductItemSkeleton />
        ) : (
          data?.pages.map((page, pageIndex) =>
            page.data.map((customer: any, customerIndex: number) => {
              const isLastItem =
                pageIndex === data.pages.length - 1 &&
                customerIndex === page.data.length - 1;

              return (
                <CustomerItem
                  key={customer.id}
                  customer={customer}
                  ref={isLastItem ? lastElementRef : null}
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
