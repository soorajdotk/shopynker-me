import apiClient from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";
import { Biohazard } from "lucide-react";
import { useState } from "react";
import { FaAngleDown } from "react-icons/fa";
import HistoryCardSkeleton from "../Skeleton/HistoryCardSkeleton";
import { coinsDetails } from "@/services/public/public_api";
import { Skeleton } from "../ui/skeleton";
import HistoryCardDropDownSkeleton from "../Skeleton/HistoryCardDropDownSkeleton";

type itemType = {
  purchaseAmount: number;
  source: string;
  createdAt: string;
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

type propsData = {
  data: CoinData;
};

function HistoryCard({ data }: propsData) {
  const [isHidden, setIsHidden] = useState<boolean>(true);

  const {
    data: coinData = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["each-reward-coin", data.shop.publicId],
    queryFn: () => coinsDetails(data.shop.publicId),
    enabled: !isHidden,
  });

  if (isError) return <p>Error: ${error.message}</p>;

  return (
    <div className="flex flex-col gap-5 bg-[#F9F9F9] rounded-md p-3">
      <div
        className="flex flex-row px-3"
        onClick={() => setIsHidden(!isHidden)}
      >
        <div className="flex justify-center items-center text-[var(--color-text-primary)] rounded-full w-12 bg-blue-800 mr-3">
          <Biohazard />
        </div>
        <div className="flex font-medium justify-between items-center w-full">
          <div className="flex flex-col">
            <span className="font-semibold text-sm">{data.shop.name}</span>
            <span className="text-[#7C7C7C] text-[13px]">Purchase reward</span>
          </div>
          <span className="text-[#05B016] text-md font-bold flex gap-x-3 items-center">
            {data.coinCount}{" "}
            {isHidden ? (
              <FaAngleDown />
            ) : (
              <FaAngleDown className="rotate-180" />
            )}
          </span>
        </div>
      </div>

      <div className={`${isHidden ? "hidden" : ""}`}>
        <>
          {isLoading ? (
             <HistoryCardDropDownSkeleton /> 
          ) : coinData && coinData.length > 0 ? (
            coinData?.map((item: itemType, index: number) => (
              <div
                key={index}
                className="bg-white p-2 rounded-lg flex font-medium justify-between items-center w-full"
              >
                <span className="text-[#7C7C7C] text-[13px]">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
                <span className="text-[#05B016] text-md font-bold">+1</span>
              </div>
            ))
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500 text-center">
              <span>No Record Available..</span>
            </div>
          )}
        </>
      </div>
    </div>
  );
}

export default HistoryCard;
