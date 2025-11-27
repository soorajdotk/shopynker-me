import { useQuery } from "@tanstack/react-query";
import { rewards } from "@/services/public/public_api";
import RewardCard from "../Items Cards/RewardCard";
import RewardCardSkeleton from "../Skeleton/RewardCardSkeleton";

type TabType = "Rewards" | "History";

type redeemData = {
  id: number;
  name: string;
  description: string;
  coinsRequired: number;
  icon: string | null;
};

type propsType = {
  activeTab: TabType;
  publicId: string | null | undefined;
  EmptyMessage: string;
  myCoin: number;
};

function RewardCardContainer({
  activeTab,
  publicId,
  EmptyMessage,
  myCoin,
}: propsType) {

  const {
    data: redeemCoinDetails = [],
    isLoading: isLoadingRedeemCoin,
    isError: isErrorRedeemCoin,
    error: errorRedeemCoin,
  } = useQuery({
    queryKey: ["redeem-reward-coin", publicId],
    queryFn: rewards,
    enabled: activeTab === "Rewards", // only run query if History is selected
  });
  console.log("redeemCoinDetails", redeemCoinDetails);

  if (isErrorRedeemCoin) return <p>Error: {errorRedeemCoin.message}</p>;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 h-full">
      {isLoadingRedeemCoin ? (
        <>
          <RewardCardSkeleton />
          <RewardCardSkeleton />
        </>
      ) : redeemCoinDetails && redeemCoinDetails.length > 0 ? (
        redeemCoinDetails.map((item: redeemData) => (
          <RewardCard key={item.id} data={item} totalCoin={myCoin} />
        ))
      ) : (
        <div className="flex items-center justify-center h-full text-gray-500 text-center">
          <span>{EmptyMessage}</span>
        </div>
      )}
    </div>
  );
}

export default RewardCardContainer;
