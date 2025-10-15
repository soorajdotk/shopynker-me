import {
  Table,
  TableRow,
  TableCell,
  TableBody,
  TableHead,
  TableHeader,
} from "@/components/ui/table";
import { useState } from "react";
import { Tag } from "lucide-react";
import TableMessage from "./TableMessage";
import SheetWrapper from "../ui/SheetWrapper";
import EditButton from "../Button/EditButton";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import type { ApiCategory } from "@/types/CategoryType";
import AddCategoryForm from "../AdminForm/AddCategoryForm";
import useCategoryActions from "@/hooks/useCategoryActions";
import EditCategoryForm from "../AdminForm/EditCategoryForm";
import { getCategories } from "@/services/admin/category_api";

const CategoryTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { remove } = useCategoryActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminCategory", search],
    queryFn: () =>
      getCategories({
        limit: 10,
        page,
        search,
      }),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Category</h1>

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
          trigger={<AddFormButton text={"Add Category"} />}
          children={<AddCategoryForm />}
          className="bg-[#F9F9F9]"
          icon={Tag}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Id</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Type</TableHead>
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
            <TableMessage message="Fetching category..." colSpan={4} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No category found" colSpan={4} />
          ) : (
            data?.data.map((item: ApiCategory) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell className="justify-end flex gap-1">
                  <SheetWrapper
                    side="right"
                    title="Edit Shop"
                    trigger={<EditButton />}
                    children={<EditCategoryForm category={item} />}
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

export default CategoryTable;
