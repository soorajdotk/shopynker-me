import {
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  TableHeader,
} from "@/components/ui/table";
import { useState } from "react";
import { Coins } from "lucide-react";
import TableMessage from "./TableMessage";
import Pagination from "./elements/Pagination";
import { useQuery } from "@tanstack/react-query";
import AdminSearchBar from "../Search/AdminSearchBar";

type CoinTransactionType = {
  id: number;
  userId: number;
  userName: string;
  userImage?: string;
  contact: string;
  location: string;
  coins: number;
  transactionType: "earned" | "spent";
  date: string;
};

const CoinTracking = () => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  
  // TODO: Replace with actual coin tracking API
  const { data, isLoading, isError, isFetching, error } = useQuery({
    queryKey: ["CoinTracking", search, page],
    queryFn: async () => {
      // Placeholder - replace with actual API call
      return {
        data: [],
        total: 0,
      };
    },
  });

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <div className="flex items-center gap-3">
        <Coins className="w-8 h-8 text-[#2563EB]" />
        <h1 className="text-4xl font-medium">Coin Tracking</h1>
      </div>

      <div className="flex justify-between gap-4">
        <AdminSearchBar
          onSearch={(query: string) => {
            setSearch(query);
          }}
          placeholder="Search by user name or contact"
        />
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User Detail</TableHead>
            <TableHead>Contact</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Coins Balance</TableHead>
            <TableHead>Last Transaction</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {isError ? (
            <TableMessage
              message={error.message}
              colSpan={5}
              className={"text-red-500"}
            />
          ) : isLoading || isFetching ? (
            <TableMessage message="Fetching coin tracking data..." colSpan={5} />
          ) : !data || !data.data || data.data.length === 0 ? (
            <TableMessage message="No coin tracking data found" colSpan={5} />
          ) : (
            data.data.map((item: CoinTransactionType) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    {item.userImage ? (
                      <img
                        src={item.userImage}
                        alt={item.userName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                        <span className="text-gray-600 font-semibold">
                          {item.userName?.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <span className="font-medium">{item.userName}</span>
                  </div>
                </TableCell>
                <TableCell>{item.contact}</TableCell>
                <TableCell>{item.location || "N/A"}</TableCell>
                <TableCell>
                  <span className="font-semibold text-[#2563EB]">
                    {item.coins} coins
                  </span>
                </TableCell>
                <TableCell>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      item.transactionType === "earned"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.transactionType === "earned" ? "+" : "-"} {item.date}
                  </span>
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

      {/* Info Card */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> This page tracks all coin transactions across the platform. 
          Connect to the backend API endpoint for coin tracking data.
        </p>
      </div>
    </div>
  );
};

export default CoinTracking
