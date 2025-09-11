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
import ImageViewer from "./elements/ImageViewer";
import DeleteButton from "../Button/DeleteButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddBannerForm from "../AdminForm/AddBannerForm";
import useBannerActions from "@/hooks/useBannerActions";
import { getBanners } from "@/services/admin/banner_api";
import type { BannerDataType } from "../AdminForm/types/BannerFormType";

const BannerTable = () => {
  const [search, setSearch] = useState("");
  const { remove } = useBannerActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminBanner", search],
    queryFn: () => getBanners(),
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
          trigger={<AddFormButton text={"Add Banner"} />}
          children={<AddBannerForm />}
          className="bg-[#F9F9F9]"
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Id</TableHead>
            <TableHead>Image</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Redirect Url</TableHead>
            <TableHead>Sort Order</TableHead>
            <TableHead className="text-right pr-10">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isError ? (
            <TableMessage
              message={error.message}
              colSpan={6}
              className={"text-red-500"}
            />
          ) : isLoading || isFetching ? (
            <TableMessage message="Fetching banners..." colSpan={6} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No Banner found" colSpan={6} />
          ) : (
            data?.data.map((item: BannerDataType) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>
                  <ImageViewer url={item.imageUrl} />
                </TableCell>
                <TableCell>{item.description}</TableCell>
                <TableCell>{item.redirectUrl}</TableCell>
                <TableCell>{item.sortOrder}</TableCell>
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

export default BannerTable;
