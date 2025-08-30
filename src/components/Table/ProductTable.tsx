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
import ImageName from "./elements/ImageName";
import SheetWrapper from "../ui/SheetWrapper";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import AddFormButton from "../Button/AddFormButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AdminSearchBar from "../Search/AdminSearchBar";
import { getProducts } from "@/services/admin/proudcts_api";
import AddNotificationForm from "../AdminForm/AddNotificationForm";
import useNotificationActions from "@/hooks/useNotificationActions";

const ProductTable = () => {
  const [search, setSearch] = useState("");
  const { remove } = useNotificationActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminNotification", search],
    queryFn: () =>
      getProducts({
        limit: 10,
        page: 1,
        search,
      }),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Notifications</h1>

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
          trigger={<AddFormButton text={"Add Notification"} />}
          children={<AddNotificationForm />}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Category</TableHead>
            <TableHead>Price</TableHead>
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
            <TableMessage message="Fetching products..." colSpan={4} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No product found" colSpan={4} />
          ) : (
            data?.data.map((item: any) => (
              <TableRow key={item.id}>
                <TableCell>
                  <ImageName url={item.image} text={item.name} />
                </TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell>{item.price}</TableCell>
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

export default ProductTable;
