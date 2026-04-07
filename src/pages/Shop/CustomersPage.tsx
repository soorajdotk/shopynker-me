import CustomersList from "@/components/Customer/CustomersList";
import { useAuth } from "@/context/AuthContext";
import { shopAnalytics } from "@/services/shop/shop_api";
import { useQuery } from "@tanstack/react-query";
import { shopynker_logo } from "@/constants/IconExport";

const CustomersPage = () => {
  const { user } = useAuth();
  const shopId = user?.publicId || "";
  
  const { data: analyticsData } = useQuery({
    queryKey: ["shopanalytics", shopId],
    queryFn: () => shopAnalytics(shopId),
    enabled: !!shopId,
  });

  return (
    <div className="flex flex-col gap-6 max-sm:p-4 p-6 items-center w-full bg-[#f8f9fb] mb-15 min-h-screen">
      
      {/* Header */}
      <div className="w-full flex items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <img
            src={analyticsData?.profileImageUrl || shopynker_logo}
            alt="shop profile"
            className="w-12 h-12 rounded-full object-cover shadow-sm border border-gray-100"
          />
          <h1 className="text-xl font-bold text-gray-900 truncate max-w-[200px] sm:max-w-[200px]">
            {analyticsData?.name || "Shop"}
          </h1>
        </div>
      </div>

      <CustomersList />
    </div>
  );
};
export default CustomersPage;
