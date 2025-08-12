import { useState } from "react";
import ShopQr from "@/components/Shop/ShopQr";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import ShopInfo from "@/components/Shop/ShopInfo";
import { shopAnalytics } from "@/services/shop/shop_api";
import ShopLogoName from "@/components/Shop/ShopLogoName";
import ErrorRefetch from "@/components/Error/ErrorRefetch";
import ShopStatusChange from "@/components/Shop/ShopStatusChange";
import ShopProfileSkeleton from "@/components/Skeleton/ShopProfileSkeleton";

const ShopProfile = () => {
  const { user } = useAuth();
  const [showQr, setShowQr] = useState<boolean>(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["shopanalytics"],
    queryFn: () => shopAnalytics(user.publicId),
  });

  if (isLoading) return <ShopProfileSkeleton />;

  return (
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 items-center w-full bg-[#F9FAFB] min-h-screen">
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
          <ShopStatusChange />
          <ShopInfo
            coinsDistributed={data.coinsDistributed}
            followers={data.followers}
            profileViews={data.profileViews}
            totalProducts={data.totalProducts}
          />
        </>
      )}
    </div>
  );
};

export default ShopProfile;
