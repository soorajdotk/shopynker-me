import { useState } from "react";
import ShopQr from "../Shop/ShopQr";
import ShopInfo from "../Shop/ShopInfo";
import { useParams } from "react-router-dom";
import ShopLogoName from "../Shop/ShopLogoName";
import { useQuery } from "@tanstack/react-query";
import ErrorRefetch from "../Error/ErrorRefetch";
import ShopStatusChange from "../Shop/ShopStatusChange";
import { shopAnalytics } from "@/services/shop/shop_api";
import ShopProfileSkeleton from "../Skeleton/ShopProfileSkeleton";

const ShopDashboard = () => {
  const { shopId } = useParams();
  const [showQr, setShowQr] = useState<boolean>(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["shopanalytics"],
    queryFn: () => shopAnalytics(shopId!),
  });

  if (isLoading) return <ShopProfileSkeleton />;
  return (
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 items-center w-full bg-[#EEEEEE] min-h-screen">
      <h1 className="text-4xl font-medium w-full py-10">Dashboard</h1>
      {isError ? (
        <ErrorRefetch
          message="Something went wrong"
          onClick={() => refetch()}
        />
      ) : (
        <>
          <div
            onClick={() => setShowQr(!showQr)}
            className="flex flex-col gap-2 bg-[#fff] rounded-xl w-full cursor-pointer p-5 max-sm:p-2 transition-all duration-300 ease-in-out"
          >
            <ShopLogoName
              showQr={showQr}
              shopName={data.name}
              shopIcon={data.profileImageUrl}
            />
            <ShopQr showQr={showQr} url={data.profileUrl} />
          </div>
          <ShopInfo
            coinsDistributed={data.coinsDistributed}
            followers={data.followers}
            profileViews={data.profileViews}
            totalProducts={data.totalProducts}
          />
          <ShopStatusChange shopId={shopId!} />
        </>
      )}
    </div>
  );
};

export default ShopDashboard;
