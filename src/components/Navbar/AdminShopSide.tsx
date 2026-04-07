import { shopAnalytics } from "@/services/shop/shop_api";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Database, Gift, Home, CreditCard } from "lucide-react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";

const AdminShopSide = () => {
  const { shopId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["shopanalytics"],
    queryFn: () => shopAnalytics(shopId!),
  });

  return (
    <div className="bg-[#F9F9F9] w-72 p-2  pt-20 flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <ArrowLeft
          onClick={() => navigate("/admin/shops")}
          className="cursor-pointer hover:bg-gray-200 p-2 rounded-full size-10"
        />

        <div>
          <span className="text-[#374151]">Shops detail</span>
          {isLoading ? (
            <span>Loading...</span>
          ) : isError ? (
            <span>Error...</span>
          ) : (
            <h4 className="text-xl font-semibold"> {data?.name}</h4>
          )}
        </div>
      </div>

      <Link
        to={`/admin/shops/${shopId}`}
        className={`${
          location.pathname === `/admin/shops/${shopId}` ? "bg-[#F6F6F6]" : ""
        } flex items-center gap-2 p-3 hover:bg-[#F6F6F6] active:bg-gray-200 rounded-lg`}
      >
        <Home />
        <span>Dashboard</span>
      </Link>

      <Link
        to={`/admin/shops/${shopId}/products`}
        className={`${
          location.pathname === `/admin/shops/${shopId}/products`
            ? "bg-[#F6F6F6]"
            : ""
        } flex items-center gap-2 p-3 hover:bg-[#F6F6F6] active:bg-gray-200 rounded-lg`}
      >
        <Database />
        <span>Products</span>
      </Link>

      <Link
        to={`/admin/shops/${shopId}/offers`}
        className={`${
          location.pathname === `/admin/shops/${shopId}/offers`
            ? "bg-[#F6F6F6]"
            : ""
        } flex items-center gap-2 p-3 hover:bg-[#F6F6F6] active:bg-gray-200 rounded-lg`}
      >
        <Gift />
        <span>Offers</span>
      </Link>

      <Link
        to={`/admin/shops/${shopId}/subscriptions`}
        className={`${
          location.pathname === `/admin/shops/${shopId}/subscriptions`
            ? "bg-[#F6F6F6]"
            : ""
        } flex items-center gap-2 p-3 hover:bg-[#F6F6F6] active:bg-gray-200 rounded-lg`}
      >
        <CreditCard />
        <span>Subscriptions</span>
      </Link>
    </div>
  );
};

export default AdminShopSide;
