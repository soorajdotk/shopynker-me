import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import TableMessage from "./TableMessage";
import SheetWrapper from "../ui/SheetWrapper";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddSubCategoryForm from "../AdminForm/AddSubCategoryForm";
import { getSubCategories } from "@/services/admin/category_api";
import useSubCategoryActions from "@/hooks/useSubCategoryActions";

const SubCategoryTable = () => {
  const [search, setSearch] = useState("");
  const { remove } = useSubCategoryActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminSubCategory", search],
    queryFn: () => getSubCategories(),
  });

  console.log(data);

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
          trigger={<div>Add Sub Category</div>}
          children={<AddSubCategoryForm />}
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
            <TableMessage message="Fetching classifieds..." colSpan={4} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No Classifieds found" colSpan={4} />
          ) : (
            data?.data.map((item: any) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.name}</TableCell>
                <TableCell>{item.category.name}</TableCell>
                <TableCell className="text-right ">
                  <ConfirmationBox
                    trigger={<DeleteButton />}
                    confirmText="Delete"
                    title="Delete Category"
                    description="Are you sure you want to delete this category? This action cannot be undone."
                    onClick={() => {
                      remove(item.id);
                    }}
                  />
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default SubCategoryTable;
