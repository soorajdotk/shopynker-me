import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ProductContainer from "./ProductContainer";
import Pagination from "../Table/elements/Pagination";
import { getShopProducts } from "@/services/shop/products_api";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";
import type { ProductGetType } from "../Product/types/ProductFormData";
import EmptyData from "../Error/EmptyData";
import ErrorRefetch from "../Error/ErrorRefetch";

const ShopProducts = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["shopProducts", page, shopId],
    queryFn: () =>
      getShopProducts({ limit: 9, page, search: "" }, shopId || ""),
  });

  return ( 
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 w-full bg-[#EEEEEE] min-h-screen">
      <h1 className="text-4xl font-medium w-full py-3">Products</h1>

      {data?.data.length === 0 ? (
        <EmptyData text={"No Products Found"} />
      ) : isError ? (
        <ErrorRefetch message="Something went wrong" onClick={refetch} />
      ) : (
        <div className="grid grid-cols-3 gap-4 max-xl:grid-cols-2 max-lg:grid-cols-1">
          {isLoading ? (
            <>
              <ProductItemSkeleton />
              <ProductItemSkeleton />
              <ProductItemSkeleton />
            </>
          ) : (
            data?.data.map((product: ProductGetType) => (
              <ProductContainer
                key={product.id}
                product={product}
                shopId={shopId || ""}
              />
            ))
          )}
        </div>
      )}

      {data?.total > 0 && (
        <Pagination
          total={data.total}
          page={page}
          limit={10}
          onPageChange={setPage}
        />
      )}
    </div>
  );
};

export default ShopProducts;
