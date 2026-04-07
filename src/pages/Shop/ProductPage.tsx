import AddProduct from "@/components/Product/AddNewProduct";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ProductList from "@/components/Product/ProductList";
import { Filter, Plus } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { shopynker_logo } from "@/constants/IconExport";
import { shopAnalytics } from "@/services/shop/shop_api";
import { useQuery } from "@tanstack/react-query";

const ProductPage = () => {
  const { user } = useAuth();
  const shopId = user?.publicId || "";
   const { data: analyticsData, isLoading: isAnalyticsLoading, isError: isAnalyticsError, refetch: refetchAnalytics } = useQuery({
      queryKey: ["shopanalytics", shopId],
      queryFn: () => shopAnalytics(shopId),
      enabled: !!shopId,
    });
  
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F8F9FB] pb-24">
      {/* Header Container matching screenshot design */}
      <div className="bg-[#F0F4FF] rounded-b-[2rem] sm:rounded-b-[3rem] p-6 sm:p-10 flex flex-col w-full shadow-sm mb-6 border-b border-indigo-50/50">
        
        {/* Top: Avatar & Name (No bell icon) */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center overflow-hidden border border-gray-100">
            <img 
              src={analyticsData?.profileImageUrl || shopynker_logo}
              alt="shop profile" 
              className="w-full h-full object-cover" 
            />
          </div>
          <span className="font-bold text-gray-900 text-[17px] tracking-tight">
             {analyticsData?.name || "Shop"}
           
          </span>
        </div>
        
        {/* Titles */}
        <div className="flex flex-col gap-1.5 mb-6">
          <span className="text-[11px] font-extrabold text-[#2563EB] tracking-widest uppercase">
            Store Inventory
          </span>
          <h1 className="text-[38px] sm:text-[46px] font-black text-gray-900 tracking-tighter leading-none">
            Live Products
          </h1>
        </div>
        
        {/* Buttons */}
        <div className="flex items-center gap-4">
          <button className="bg-[#E5E7EB] hover:bg-gray-300 transition-colors text-gray-800 font-bold text-[14px] px-6 py-3 rounded-full flex items-center gap-2 shadow-sm border border-transparent">
            <Filter className="w-[18px] h-[18px]" strokeWidth={2.5} />
            Filter
          </button>
          
          <SheetWrapper
            side="bottom"
            title="Add New Product"
            description="Fill in the details to add a new product"
            trigger={
              <button className="bg-[#2563EB] hover:bg-blue-700 transition-colors text-white font-bold text-[14px] px-6 py-3 rounded-full flex items-center gap-2 shadow-md shadow-blue-600/20 active:scale-95">
                <Plus className="w-5 h-5" strokeWidth={3} />
                New Product
              </button>
            }
            children={<AddProduct />}
          />
        </div>
      </div>
      
      {/* Product List */}
      <div className="px-4 sm:px-8 w-full max-w-7xl mx-auto">
        <ProductList />
      </div>
    </div>
  );
};

export default ProductPage;
