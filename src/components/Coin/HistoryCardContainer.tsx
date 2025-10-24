import { useQuery } from "@tanstack/react-query";
import HistoryCardSkeleton from "../Skeleton/HistoryCardSkeleton";
import HistoryCard from "../Items Cards/HistoryCard";
import { getCoinsSummary } from "@/services/public/public_api";

const TABS = ["Rewards", "History"] as const;
type TabType = (typeof TABS)[number];

type propsType = {
  activeTab: TabType;
  publicId: string | null | undefined;
  EmptyMessage: string;
};

type CoinData = {
  coinCount: number;
  totalPurchaseAmount: number;
  shop: {
    username: string;
    name: string;
    publicId: string | null;
  };
};

function HistoryCardContainer({ activeTab, publicId, EmptyMessage }: propsType) {
  const {
    data: coinDetails = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reward-coin", publicId],
    queryFn: () => getCoinsSummary(publicId || ""),
    enabled: activeTab === "History", // only run query if History is selected
  });
  console.log("coinDetails", coinDetails);

  if (isError) return <p>Error: {error.message}</p>;

  return (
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
          <span>{EmptyMessage}</span>
        </div>
      )}
    </div>
  );
}

export default HistoryCardContainer;
