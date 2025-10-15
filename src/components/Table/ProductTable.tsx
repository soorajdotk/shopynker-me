import { useState } from "react";
import { Box } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import Pagination from "./elements/Pagination";
import ErrorRefetch from "../Error/ErrorRefetch";
import { useQuery } from "@tanstack/react-query";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddProductForm from "../AdminForm/AddProductForm";
import AdminProductItem from "../Product/AdminProductItem";
import { getProducts } from "@/services/admin/proudcts_api";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";

const ProductTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isLoading, isError, isFetching, refetch } = useQuery({
    queryKey: ["AdminProducts", search, page],
    queryFn: () =>
      getProducts({
        limit: 10,
        page,
        search,
      }),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Products</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add New Product"
          trigger={<AddFormButton text={"Add Product"} />}
          children={<AddProductForm />}
          className="bg-[#F9F9F9]"
          icon={Box}
        />
      </div>

      {isLoading || isFetching ? (
        <>
          <ProductItemSkeleton />
          <ProductItemSkeleton />
          <ProductItemSkeleton />
        </>
      ) : isError ? (
        <ErrorRefetch message="Something went wrong" onClick={refetch} />
      ) : (
        <div className="grid grid-cols-3 gap-4 max-lg:grid-cols-2 max-md:grid-cols-1">
          {data?.total === 0 ? (
            <span>No products found</span>
          ) : (
            data?.data.map((product: any) => (
              <AdminProductItem
                product={product}
                key={product.id}
                shopPublicId=""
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

export default ProductTable;
