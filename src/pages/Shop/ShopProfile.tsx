import { useState } from "react";
import { Bell, Crown } from "lucide-react";
import ShopQr from "@/components/Shop/ShopQr";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import ShopInfo from "@/components/Shop/ShopInfo";
import { shopAnalytics } from "@/services/shop/shop_api";
import ShopLogoName from "@/components/Shop/ShopLogoName";
import ErrorRefetch from "@/components/Error/ErrorRefetch";
import ShopStatusChange from "@/components/Shop/ShopStatusChange";
import ShopProfileSkeleton from "@/components/Skeleton/ShopProfileSkeleton";
import { Link } from "react-router-dom";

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
      <div className="w-full flex items-center justify-between max-sm:p-2 p-4">
        <img
          src={data.profileImageUrl}
          alt="shop logo"
          className="w-10 h-10 rounded-full"
        />

        <div className="flex items-center gap-2">
          {/* <span className="bg-[#EDEDED] rounded-full py-2 px-5">Free</span> */}
          <Link
            to={"/shop/subscription"}
            className="bg-[#EDEDED] hover:bg-gray-200 active:bg-gray-300 cursor-pointer rounded-full py-2 px-5 flex items-center justify-center gap-2"
          >
            <Crown className="w-4" />
            Upgrade
          </Link>
          <span className="bg-[#EDEDED] rounded-full w-10 h-10 flex items-center justify-center ">
            <Bell className="w-4" />
          </span>
        </div>
      </div>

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
          <ShopStatusChange shopId={user.publicId} />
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
