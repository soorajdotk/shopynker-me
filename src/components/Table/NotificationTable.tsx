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
import { AlarmClock } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import EditButton from "../Button/EditButton";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import DeleteButton from "../Button/DeleteButton";
import ConfirmationBox from "../ui/ConfirmationBox";
import AddFormButton from "../Button/AddFormButton";
import AdminSearchBar from "../Search/AdminSearchBar";
import AddNotificationForm from "../AdminForm/AddNotificationForm";
import useNotificationActions from "@/hooks/useNotificationActions";
import { getNotifications } from "@/services/admin/notification_api";
import EditNotificationForm from "../AdminForm/EditNotificationForm";
import CategoryContainer from "../AdminForm/elements/CategoryContainer";

interface NotificationItem {
  id: number;
  type: "offer" | "product" | string; // if more types exist, add them
  body: string;
  title: string;
  sentAt: string; // ISO date string
  targetType: "user" | "ALL" | string;
  actionUrl: string | null;
  recipients: {userId: number, shopId: number, isRead: boolean}[]; // if you know recipient structure, replace `any`
}


const NotificationTable = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { remove } = useNotificationActions();
  const { data, isLoading, isError, error, isFetching } = useQuery({
    queryKey: ["AdminNotification", search],
    queryFn: () =>
      getNotifications({
        limit: 10,
        page,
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
          title="Add Notification"
          trigger={<AddFormButton text={"Add Notification"} />}
          children={<AddNotificationForm />}
          className="bg-[#F9F9F9]"
          icon={AlarmClock}
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Target Type</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Action Url</TableHead>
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
            <TableMessage message="Fetching Notifications..." colSpan={6} />
          ) : data.data.length === 0 ? (
            <TableMessage message="No Notification found" colSpan={6} />
          ) : (
            data?.data.map((item: NotificationItem) => (
              <TableRow key={item.id}>
                <TableCell>{item.title}</TableCell>
                <TableCell>
                  <CategoryContainer text={item.targetType} />
                </TableCell>
                <TableCell>{item.type}</TableCell>
                <TableCell>{item.body}</TableCell>
                <TableCell>{item.actionUrl}</TableCell>
                <TableCell className="justify-end flex gap-1">
                  <SheetWrapper
                    side="right"
                    title="Edit Shop"
                    trigger={<EditButton />}
                    children={<EditNotificationForm notificationId={item.id} />}
                    className="bg-[#F9F9F9]"
                    icon={AlarmClock}
                  />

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

export default NotificationTable;
