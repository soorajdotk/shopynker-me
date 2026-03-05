import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { Tags } from "lucide-react";
import TableMessage from "./TableMessage";
import EditButton from "../Button/EditButton";
import SheetWrapper from "../ui/SheetWrapper";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import AddFormButton from "../Button/AddFormButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AdminSearchBar from "../Search/AdminSearchBar";
import type { ApiSubCategory } from "@/types/CategoryType";
import AddSubCategoryForm from "../AdminForm/AddSubCategoryForm";
import { getSubCategories } from "@/services/admin/category_api";
import useSubCategoryActions from "@/hooks/useSubCategoryActions";
import EditSubCategoryForm from "../AdminForm/EditSubCategoryForm";

const SubCategoryTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { remove } = useSubCategoryActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminSubCategory", search],
    queryFn: () =>
      getSubCategories({
        limit: 10,
        page,
        search,
      }),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Sub Category</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add Category"
          trigger={<AddFormButton text={"Add Sub Category"} />}
          children={<AddSubCategoryForm />}
          icon={Tags}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Id</TableHead>
            <TableHead>Sub Category</TableHead>
            <TableHead>Category </TableHead>
            <TableHead className="text-right pr-10">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isError ? (
            <TableMessage
              message={error.message}
              colSpan={4}
              className={"text-red-500"}
            />
          ) : isLoading || isFetching ? (
            <TableMessage message="Fetching sub categories..." colSpan={4} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No sub categories found" colSpan={4} />
          ) : (
            data?.data.map((item: ApiSubCategory) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.category.name}</TableCell>
                <TableCell className="justify-end flex gap-1">
                  <SheetWrapper
                    side="right"
                    title="Edit Shop"
                    trigger={<EditButton />}
                    children={<EditSubCategoryForm subCategory={item} />}
                    className="bg-[#F9F9F9]"
                  />

                  <ConfirmationBox
                    trigger={<DeleteButton />}
                    confirmText="Delete"
                    title="Delete Category"
                    description="Are you sure you want to delete this category? This action cannot be undone."
                    onClick={() => {
                      remove(item.id.toString());
                    }}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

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

export default SubCategoryTable;
