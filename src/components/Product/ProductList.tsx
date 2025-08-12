import { useInfiniteQuery } from "@tanstack/react-query";
import ProductItem from "./ProductItem";
import { useAuth } from "@/context/AuthContext";
import { getShopProducts } from "@/services/shop/products_api";
import { useInfiniteScrollObserver } from "@/hooks/useInfiniteScrollObserver";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";

const ProductList = () => {
  const { user } = useAuth();

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["products", user?.publicId],
    queryFn: ({ pageParam = 1 }) =>
      getShopProducts(
        {
          limit: 10,
          page: pageParam,
          search: "",
        },
        user.publicId
      ),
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

  if (isError) return <div>error...</div>;
  if (isLoading) return <ProductItemSkeleton />;

  return (
    <div className="items-center flex flex-col gap-2 w-full">
      {data?.pages.map((page, pageIndex) =>
        page.data.map((product: any, productIndex: number) => {
          const isLastItem =
            pageIndex === data.pages.length - 1 &&
            productIndex === page.data.length - 1;

          return (
            <ProductItem
              key={product.id}
              product={product}
              ref={isLastItem ? lastElementRef : null}
            />
          );
        })
      )}

      {isFetchingNextPage && <div>Loading more...</div>}
    </div>
  );
};

export default ProductList;
