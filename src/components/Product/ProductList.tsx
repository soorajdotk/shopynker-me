import { useInfiniteQuery } from "@tanstack/react-query";
import ProductItem from "./ProductItem";
import { useAuth } from "@/context/AuthContext";
import { getShopProducts } from "@/services/shop/products_api";
import { useInfiniteScrollObserver } from "@/hooks/useInfiniteScrollObserver";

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
          limit: 2,
          page: pageParam,
          search: "",
        },
        user.publicId
      ),
    getNextPageParam:(lastPage) => {
    const totalPages = Math.ceil(lastPage.total / lastPage.limit);
    return lastPage.page < totalPages ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000,
  });

  console.log(data);

  const lastElementRef = useInfiniteScrollObserver({
    fetchNextPage,
    hasNextPage: !!hasNextPage,
    isFetchingNextPage,
    isLoading,
  });

  if (isError) return <div>Error loading products</div>;
  if (isLoading) return <div>Loading...</div>;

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
