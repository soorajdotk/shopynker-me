import {
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  TableHeader,
} from "@/components/ui/table";
import { useState } from "react";
import { Store } from "lucide-react";
import TableMessage from "./TableMessage";
import SheetWrapper from "../ui/SheetWrapper";
import EditButton from "../Button/EditButton";
import Pagination from "./elements/Pagination";
import ShopDetail from "./elements/ShopDetail";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import AddShopForm from "../AdminForm/AddShopForm";
import AddFormButton from "../Button/AddFormButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import useShopActions from "@/hooks/useShopActions";
import EditShopForm from "../AdminForm/EditShopForm";
import AdminSearchBar from "../Search/AdminSearchBar";
import { getAllShops } from "@/services/admin/shops_api";
import ImageName from "./elements/ImageName";

export interface ShopCategory {
  id: number;
  name: string;
}

export interface Shop {
  id: number;
  publicId: string;
  name: string;
  username: string;
  district: string;
  location: {
    latitude: number;
    longitude: number;
  } | null;
  category: ShopCategory;
  categories: ShopCategory[];
  whatsapp: string;
  isHomeBased: boolean;
  landmark: string | null;
  profileImage: string | null;
}

const ShopTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { remove } = useShopActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["adminShop", search, page],
    queryFn: () =>
      getAllShops({
        limit: 10,
        page,
        search,
      }),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Shops</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add New Shop"
          trigger={<AddFormButton text={"Add Shop"} />}
          children={<AddShopForm />}
          className="bg-[#F9F9F9]"
          icon={Store}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Username</TableHead>
            <TableHead>Action</TableHead>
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
            <TableMessage message="Fetching shops..." colSpan={4} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No shop found" colSpan={4} />
          ) : (
            data?.data.map((item: Shop) => (
              <TableRow key={item.publicId}>
                <TableCell>
                  <ShopDetail
                    shopId={item.publicId}
                    name={item.name}
                    district={item.district}
                    whatsapp={item.whatsapp}
                  />
                </TableCell>
                <TableCell>
                   <ImageName url={item.profileImage || ""} text={item.username} />
                </TableCell>
                <TableCell className="flex flex-col gap-3">
                  <SheetWrapper
                    side="right"
                    title="Edit Shop"
                    trigger={<EditButton />}
                    children={<EditShopForm shopId={item.publicId} />}
                    className="bg-[#F9F9F9]"
                  />

                  <ConfirmationBox
                    trigger={<DeleteButton />}
                    confirmText="Delete"
                    title="Delete Category"
                    description="Are you sure you want to delete this category? This action cannot be undone."
                    onClick={() => {
                      remove(item.publicId);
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

export default ShopTable;
