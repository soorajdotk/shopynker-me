import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Crown, Settings } from "lucide-react";
import ShopQr from "@/components/Shop/ShopQr";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import ShopInfo from "@/components/Shop/ShopInfo";
import { shopynker_logo } from "@/constants/IconExport";
import { shopAnalytics } from "@/services/shop/shop_api";
import ShopLogoName from "@/components/Shop/ShopLogoName";
import ErrorRefetch from "@/components/Error/ErrorRefetch";
import ShopStatusChange from "@/components/Shop/ShopStatusChange";
import ShopProfileSkeleton from "@/components/Skeleton/ShopProfileSkeleton";

const ShopProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showQr, setShowQr] = useState<boolean>(false);

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["shopanalytics"],
    queryFn: () => shopAnalytics(user?.publicId || ""),
  });

  if (isLoading) return <ShopProfileSkeleton />;

  return (
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 items-center w-full bg-[#F9FAFB] mb-15 min-h-screen">
      <div className="w-full flex items-center justify-between max-sm:p-2 p-4">
        <img
          src={shopynker_logo}
          alt="shop logo"
          className="w-20 h-20 rounded-full "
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
          <span onClick={() => navigate("/shop/notification")} className="bg-[#EDEDED] rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-200 active:bg-gray-300 cursor-pointer">
            <Bell className="w-4" strokeWidth={2.5} />
          </span>
          <Link
            to={"/shop/settings"}
            className="bg-[#EDEDED] rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-200 active:bg-gray-300 cursor-pointer"
          >
            <Settings className="w-5" />
          </Link>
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
            className="flex flex-col gap-2 bg-[#ffffff] rounded-xl w-full cursor-pointer p-5 max-sm:p-2 transition-all duration-300 ease-in-out"
          >
            <ShopLogoName
              showQr={showQr}
              shopName={data.name}
              shopIcon={data.profileImageUrl}
            />
            <ShopQr showQr={showQr} url={data.profileUrl} />
          </div>
          <ShopStatusChange shopId={user?.publicId || ""} />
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
