import {
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  TableHeader,
} from "@/components/ui/table";
import { useCallback, useState } from "react";
import { Coins } from "lucide-react";
import TableMessage from "./TableMessage";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import AdminSearchBar from "../Search/AdminSearchBar";
import { getAdminCoins } from "@/services/admin/coins_api";
import { format } from "date-fns";
import AssignBadgeDialog from "../Badge/AssignBadgeDialog";

type CoinTransactionType = {
  id: number;
  userId: number;
  shopId: number;
  purchaseAmount: number | null;
  source: string;
  created_at: string;
  shop: {
    username: string;
    name: string;
    publicId: string;
  };
  user: {
    username: string;
    firstName: string;
    publicId: string;
  };
};

const CoinTracking = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, isFetching, error } = useQuery({
    queryKey: ["CoinTracking", search, page],
    queryFn: () => getAdminCoins(page, search),
  });

  // const transactions = data?.data || [];
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

const transactions = (data?.data || [])
  .slice()
  .sort((a, b) =>
    sortOrder === "desc"
      ? (b.purchaseAmount || 0) - (a.purchaseAmount || 0)
      : (a.purchaseAmount || 0) - (b.purchaseAmount || 0)
  );
  const total = data?.total || 0;

  const handleSearch = useCallback((query: string) => {
    setSearch(query);
    setPage(1);
  }, []);

  const [assignTarget, setAssignTarget] = useState<{ userId: string; userName: string } | null>(null);

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Coins className="w-8 h-8 text-[#2563EB]" />
        <h1 className="text-4xl font-medium">Coin Tracking</h1>
      </div>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={handleSearch}
          placeholder="Search by user or shop name"
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Shop</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Amount</TableHead>
            <TableHead>Date</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isError ? (
            <TableMessage
              message={(error as any)?.message || "Error fetching data"}
              colSpan={5}
              className={"text-red-500"}
            />
          ) : isLoading || isFetching ? (
            <TableMessage message="Fetching coin tracking data..." colSpan={5} />
          ) : transactions.length === 0 ? (
            <TableMessage message="No coin tracking data found" colSpan={5} />
          ) : (
            transactions.map((item: CoinTransactionType) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{item.user.firstName}</span>
                    <span className="text-xs text-gray-500">@{item.user.username}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{item.shop.name}</span>
                    <span className="text-xs text-gray-500">@{item.shop.username}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    item.source === 'qr_scan' 
                      ? 'bg-blue-100 text-blue-700' 
                      : 'bg-indigo-100 text-indigo-700'
                  }`}>
                    {item.source.replace('_', ' ')}
                  </span>
                </TableCell>
                <TableCell>
                  <span className="font-semibold text-gray-900">
                    {item.purchaseAmount !== null ? `₹${item.purchaseAmount}` : "N/A"}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-700">
                      {item.created_at && !isNaN(new Date(item.created_at).getTime()) 
                        ? format(new Date(item.created_at), "dd MMM yyyy") 
                        : "N/A"}
                    </span>
                    <span className="text-[10px] text-gray-500">
                      {item.created_at && !isNaN(new Date(item.created_at).getTime()) 
                        ? format(new Date(item.created_at), "hh:mm a") 
                        : ""}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <button
                    onClick={() =>
                      setAssignTarget({
                        userId: item.user.publicId,
                        userName: item.user.firstName,
                      })
                    }
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 border border-indigo-200 transition-colors whitespace-nowrap"
                  >
                    🎖️ Assign Badge
                  </button>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      {assignTarget && (
        <AssignBadgeDialog
          userId={assignTarget.userId}
          userName={assignTarget.userName}
          onClose={() => setAssignTarget(null)}
        />
      )}

      {total > 10 && (
        <Pagination
          total={total}
          page={page}
          limit={10}
          onPageChange={setPage}
        />
      )}

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
        <p className="text-sm text-blue-800">
          <strong>Backend Connected:</strong> This page is now successfully fetching real-time coin tracking data from the Shopynker API.
        </p>
      </div>
    </div>
  );
};

export default CoinTracking
