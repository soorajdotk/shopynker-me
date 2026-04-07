import SheetWrapper from "@/components/ui/SheetWrapper";
import AddOfferForm from "@/components/Offer/AddOfferForm";
import OfferItemList from "@/components/Offer/OfferItemList";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { shopAnalytics } from "@/services/shop/shop_api";
import { shopynker_logo } from "@/constants/IconExport";
import { Plus } from "lucide-react";
const Offers = () => {
  const { user } = useAuth();

  const shopId = user?.publicId || "";

   const { data: analyticsData } = useQuery({
    queryKey: ["shopanalytics", shopId],
    queryFn: () => shopAnalytics(shopId),
    enabled: !!shopId,
  });

  
  return (
    <div className="overflow-hidden flex flex-col w-full min-h-screen bg-[#F9FAFB] pb-20">
      
      {/* 1. Shop Header (Navbar) */}
      <div className="flex justify-between items-center w-full px-8 py-4 bg-white border-b border-gray-100 z-10 sticky top-0">
        <div className="flex items-center gap-3">
           <img 
          src={analyticsData?.profileImageUrl || shopynker_logo} 
          alt="Profile Avatar" 
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover border border-gray-200 shadow-sm"
        />
          
          <span className="font-bold text-[#000000] text-[20px] tracking-tight">
              {analyticsData?.name || "Shop"}
          </span>
        </div>
        
        
      </div>

      <div className="flex flex-col gap-6 w-full p-8 max-md:p-4 max-sm:p-2 max-w-5xl mx-auto mt-2">
  
  {/* Rewards Title & Subtitle */}
  <div className="flex flex-col gap-1.5 px-2">
    <h1 className="font-[800] text-[32px] text-gray-900 tracking-tight leading-none">
      Rewards
    </h1>
    <p className="text-[15px] font-medium text-gray-500 max-w-[400px]">
      Manage your customer incentives and validity windows.
    </p>
  </div>

  {/* List + Draft Card grouped with no gap between them */}
  <div className="flex flex-col gap-3">
    <OfferItemList />
    <SheetWrapper
      side="bottom"
      title="Create Loyalty Offer"
      description="Set up new reward offer for your customers"
      className="md:max-w-2xl lg:max-w-4xl md:mx-auto md:rounded-t-2xl md:border-x md:border-t md:border-gray-200"
      trigger={
        <div className="bg-white border-[2px] border-dashed border-[#E2E8F0] hover:border-[#CBD5E1] rounded-[24px] p-10 flex flex-col items-center justify-center cursor-pointer transition-all duration-300 group shadow-sm hover:shadow-md active:scale-[0.99] mx-2">
          <div className="bg-white shadow-sm border border-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-transform duration-300 relative group-hover:scale-[1.05]">
            <div className="absolute w-[44px] h-[44px] bg-[#2563EB] rounded-full flex items-center justify-center shadow-md">
              <Plus size={24} className="text-white relative top-[1px]" strokeWidth={2.5} />
            </div>
          </div>
          <h3 className="font-bold text-[18px] text-gray-900 mb-1.5 tracking-tight">
            Draft New Reward
          </h3>
          <p className="text-[14px] font-medium text-gray-400">
            Start with a template or from scratch.
          </p>
        </div>
      }
      children={<AddOfferForm />}
    />
  </div>

</div>
</div>
  );
};

export default Offers;