import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { Coins, Search, ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { getShopCoinRecipients } from "@/services/shop/coin_api";

const LIMIT = 10;

type CoinRecord = {
  id: number;
  userId: number;
  shopId: number;
  purchaseAmount: number | null;
  source: "shop_assigned" | "qr_scan";
  createdAt: string;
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

function Loyalty() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
    clearTimeout((window as any).__loyaltySearchTimer);
    (window as any).__loyaltySearchTimer = setTimeout(() => {
      setDebouncedSearch(value);
    }, 500);
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["shopCoinRecipients", debouncedSearch, page, user?.publicId],
    queryFn: () =>
      getShopCoinRecipients({ limit: LIMIT, page, search: debouncedSearch, shopId: user?.publicId }),
    enabled: !!user?.publicId,
  });

  // const records: CoinRecord[] = data?.data || [];
  const records: CoinRecord[] = (data?.data || []).filter((item) =>
    `${item.user.firstName} ${item.user.username}`
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase())
  );
  const total: number = data?.total || data?.meta?.total || 0;
  const totalPages = Math.ceil(total / LIMIT);

  const getSourceLabel = (source: string) => {
    switch (source) {
      case "qr_scan":
        return { text: "QR Scan", color: "bg-green-100 text-green-700" };
      case "shop_assigned":
        return { text: "Assigned", color: "bg-blue-100 text-blue-700" };
      default:
        return { text: source, color: "bg-gray-100 text-gray-700" };
    }
  };

  return (
    <div className="flex flex-col w-full p-10 max-md:p-4 max-sm:p-2 gap-6">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <Coins className="w-7 h-7 text-[#2563EB]" />
          <h3 className="font-semibold text-xl">Loyalty</h3>
        </div>

        <button 
          onClick={() => navigate("assign")}
          className="bg-[#2563EB] rounded-md flex items-center gap-2 text-white px-8 py-2.5 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95 max-sm:w-full"
        >
          Assign Coins
        </button>
      </div>

      {/* Search Bar */}
      <div className="flex gap-2 items-center rounded-lg py-2.5 w-full px-3 border border-gray-200 bg-white shadow-sm focus-within:border-blue-400 transition-colors">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="outline-none placeholder:text-gray-400 text-sm w-full"
          placeholder="Search by name or username..."
        />
      </div>

      {/* Recipients List */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {/* Table Header */}
        <div className="grid grid-cols-[1fr_90px_100px_120px] max-sm:grid-cols-[1fr_70px_80px] gap-4 px-5 py-3 bg-gray-50 border-b border-gray-100">
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Customer
          </span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Source
          </span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            Amount
          </span>
          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider max-sm:hidden">
            Date
          </span>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="flex items-center justify-center py-16 text-gray-400">
            <div className="animate-spin rounded-full h-6 w-6 border-2 border-blue-600 border-t-transparent mr-3" />
            <span className="text-sm">Loading...</span>
          </div>
        ) : isError ? (
          <div className="flex items-center justify-center py-16 text-red-500">
            <span className="text-sm">
              {(error as Error)?.message || "Failed to load data"}
            </span>
          </div>
        ) : records.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-2">
            <Coins className="w-10 h-10 text-gray-300" />
            <span className="text-sm">No coin recipients yet</span>
            <span className="text-xs text-gray-300">
              Assign coins to customers or they scan your QR code
            </span>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {records.map((item) => {
              const source = getSourceLabel(item.source);
              return (
                <div
                  key={item.id}
                  className="grid grid-cols-[1fr_90px_100px_120px] max-sm:grid-cols-[1fr_70px_80px] gap-4 px-5 py-3.5 items-center hover:bg-gray-50/50 transition-colors"
                >
                  {/* User Info */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <span className="text-blue-600 font-semibold text-sm">
                        {item.user.firstName?.charAt(0)?.toUpperCase() || "?"}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.user.firstName}
                      </p>
                      <p className="text-xs text-gray-400 truncate">
                        @{item.user.username}
                      </p>
                    </div>
                  </div>

                  {/* Source */}
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full w-fit ${source.color}`}
                  >
                    {source.text}
                  </span>

                  {/* Purchase Amount */}
                  <span className="text-sm font-semibold text-[#2563EB]">
                    {item.purchaseAmount !== null
                      ? `₹${item.purchaseAmount}`
                      : "—"}
                  </span>


                  {/* <span className="text-xs text-gray-400 max-sm:hidden">
                    {new Date(item.created_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </span> */}
                  <span className="text-xs text-gray-400 max-sm:hidden">
                    {(() => {
                      if (!item.createdAt) return "—";
                      const datePart = item.createdAt.split("T")[0].split(" ")[0];
                      const [year, month, day] = datePart.split("-").map(Number);
                      if (!year || !month || !day) return "—";
                      return new Date(year, month - 1, day).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      });
                    })()}
                  </span>

                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="p-2 rounded-md bg-white border border-gray-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={`w-9 h-9 text-sm rounded-md cursor-pointer transition-colors ${p === page
                  ? "bg-[#2563EB] text-white"
                  : "bg-white border border-gray-200 hover:bg-gray-50"
                }`}
            >
              {p}
            </button>
          ))}

          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="p-2 rounded-md bg-white border border-gray-200 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-gray-50 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default Loyalty;