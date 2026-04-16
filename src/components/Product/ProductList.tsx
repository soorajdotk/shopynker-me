import ProductItem from "./ProductItem";
import { useAuth } from "@/context/AuthContext";
import { useInfiniteQuery } from "@tanstack/react-query";
import type { ProductGetType } from "./types/ProductFormData";
import { getShopProducts } from "@/services/shop/products_api";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";
import { useInfiniteScrollObserver } from "@/hooks/useInfiniteScrollObserver";

const ProductList = () => {
  const { user } = useAuth();

  const {
    data,
    isError,
    isLoading,
    hasNextPage,
    fetchNextPage,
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
        user?.publicId as string
      ),
    getNextPageParam: (lastPage) => {
      if (!lastPage || typeof lastPage.total !== 'number') return undefined;
      const totalPages = Math.ceil(lastPage.total / lastPage.limit);
      return lastPage.page < totalPages ? lastPage.page + 1 : undefined;
    },
    initialPageParam: 1,
    staleTime: 1000,
    enabled: !!user?.publicId,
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
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-24">
      {data?.pages.map((page, pageIndex) =>
        page?.data?.map((product: ProductGetType, productIndex: number) => {
          const isLastItem =
            pageIndex === data.pages.length - 1 &&
            productIndex === page.data.length - 1;

          return (
            <ProductItem
              key={product.id}
              product={product}
              shopPublicId={user?.publicId as string}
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
