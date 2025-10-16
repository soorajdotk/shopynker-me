import { ChevronLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { GiTwoCoins } from "react-icons/gi";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

import HistoryCard from "../../components/Items Cards/HistoryCard";
import RewardCard from "../../components/Items Cards/RewardCard";
import apiClient from "@/lib/apiClient";
import { useAuth } from "@/context/AuthContext";

import leafO from "../../../public/leafO.png";
import leafG from "../../../public/leafG.svg";
import leaf from "../../../public/leaf.svg";
import HistoryCardSkeleton from "@/components/Skeleton/HistoryCardSkeleton";
import CoinProfileSkeleton from "@/components/Skeleton/CoinProfileSkeleton";
import { getCoinsSummary } from "@/services/public/public_api";

type CoinData = {
  coinCount: number;
  totalPurchaseAmount: number;
  shop: {
    username: string;
    name: string;
    publicId: string;
  };
};

const TABS = ["Rewards", "History"] as const;
type TabType = (typeof TABS)[number];

const Coins = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<TabType>("Rewards");

  const {
    data: coinDetails = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reward-coin", user?.publicId],
    queryFn: ()=> getCoinsSummary(user?.publicId),
    enabled: !!user?.publicId, // only run query if user is available
  });

  if (isError) return <p>Error: {error.message}</p>;

  return (
    <section className="p-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      {/* Header */}
      <div className="flex items-center py-5 justify-center w-full relative">
        <ChevronLeft
          onClick={() => navigate(location.state?.from || "/")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9] cursor-pointer hover:bg-[#ececec]"
        />
        <h2 className="text-xl font-semibold">My Coins</h2>
      </div>

      {/* Coin Display */}
      {isLoading ? (
        <CoinProfileSkeleton />
      ) : (
        <div className="bg-[url('/frameCoin.png')] bg-cover bg-[#f8f8f8] flex justify-center items-center gap-2 rounded-md h-30 shrink-0 relative">
          {/* Decorative leaves */}
          <div className="absolute inset-0 pointer-events-none">
            <img
              className="absolute -left-2 -top-2"
              src={leafO}
              alt="Leaf Ornament Orange"
            />
            <img
              className="absolute -right-2 -bottom-2"
              src={leafG}
              alt="Leaf Ornament Green"
            />
            <img
              className="absolute -right-5 -top-5"
              src={leaf}
              alt="Leaf Ornament"
            />
          </div>

          {/* Coin count */}
          <div className="flex gap-3 items-center">
            <GiTwoCoins className="text-[#E38821] size-8" />
            <div className="flex flex-col">
              <span className="text-xl text-[#60A84C] font-semibold">
                {coinDetails[0]?.coinCount ?? 0}
              </span>
              <span className="text-sm text-[#7C7C7C]">Coins</span>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex justify-start font-medium text-[#00000080]">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`relative p-3 ${
              activeTab === tab ? "text-black" : ""
            } transition-colors`}
          >
            {tab}
            {activeTab === tab && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-black rounded-2xl transition-all duration-400" />
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "History" ? (
        <div className="flex flex-col gap-3 h-full overflow-scroll">
          {isLoading ? (
            <>
              <HistoryCardSkeleton />
              <HistoryCardSkeleton />
              <HistoryCardSkeleton />
              <HistoryCardSkeleton />
              <HistoryCardSkeleton />
            </>
          ) : coinDetails && coinDetails.length > 0 ? (
            coinDetails.map((item: CoinData, index: number) => (
              <HistoryCard key={index} data={item} />
            ))
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-center">
              <span>No Details Available..</span>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3 h-full overflow-scroll">
          <RewardCard />
        </div>
      )}
    </section>
  );
};

export default Coins;
