import { useState } from "react";
import ShopQr from "@/components/Shop/ShopQr";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import ShopInfo from "@/components/Shop/ShopInfo";
import { shopAnalytics } from "@/services/shop/shop_api";
import ShopLogoName from "@/components/Shop/ShopLogoName";
import ShopStatusChange from "@/components/Shop/ShopStatusChange";

const ShopProfile = () => {
  const { user } = useAuth();
  const [showQr, setShowQr] = useState<boolean>(false);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["shopanalytics"],
    queryFn: () => shopAnalytics(user.publicId),
  });

  console.log(data, "data");

  if (isError) return <div>error</div>;
  if (isLoading) return <div>loading</div>;

  return (
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 min-h-dvh items-center w-full bg-[#F9FAFB]">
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

      <ShopStatusChange isOpen={data.isOpen} />
      <ShopInfo
        coinsDistributed={data.coinsDistributed}
        followers={data.followers}
        profileViews={data.profileViews}
        totalProducts={data.totalProducts}
      />
    </div>
  );
};

export default ShopProfile;
