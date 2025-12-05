import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useState } from "react";
import { User } from "lucide-react";
import TableMessage from "./TableMessage";
import SheetWrapper from "../ui/SheetWrapper";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import AddUserForm from "../AdminForm/AddUserForm";
import AddFormButton from "../Button/AddFormButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import useUserActions from "@/hooks/useUserActions";
import { getFullName } from "@/utils/stringActions";
import { getUsers } from "@/services/admin/user_api";
import AdminSearchBar from "../Search/AdminSearchBar";
import ImageName from "./elements/ImageName";

interface User {
  id: number;
  publicId: string;
  firstName: string;
  lastName: string | null;
  username: string;
  createdBy: number | null;
  phone: string;
  email: string;
  profileImage: string;
  referenceCode: string | null;
  isActive: boolean;
  deletedAt: string | null;
}

const UserTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { remove } = useUserActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminUsers", search, page],
    queryFn: () =>
      getUsers({
        limit: 10,
        page,
        search,
      }),
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Users</h1>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search"
        />

        <SheetWrapper
          side="right"
          title="Add New User"
          trigger={<AddFormButton text={"Add User"} />}
          children={<AddUserForm />}
          className="bg-[#F9F9F9]"
          icon={User}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>User Name</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Status</TableHead>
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
            <TableMessage message="Fetching users..." colSpan={6} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No users found" colSpan={6} />
          ) : (
            data?.data.map((item: User) => (
              <TableRow key={item.publicId}>
                <TableCell>
                  <ImageName url={item.profileImage} text={getFullName(item.firstName, item.lastName)} />
                </TableCell>
                <TableCell>{item.username}</TableCell>
                <TableCell>{item.phone}</TableCell>
                <TableCell>{item.email}</TableCell>
                <TableCell>{item.isActive ? "Active" : "Inactive"}</TableCell>
                <TableCell className="text-right ">
                  <ConfirmationBox
                    trigger={<DeleteButton />}
                    confirmText="Delete"
                    title="Delete User"
                    description="Are you sure you want to delete this User? This action cannot be undone."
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

export default UserTable;
