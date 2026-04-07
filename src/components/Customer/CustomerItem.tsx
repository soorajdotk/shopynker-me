import { forwardRef } from "react";
import { ShoppingBag, Plus } from "lucide-react";
import type { CustomerType } from "./CustomerDataType";
import { useNavigate } from "react-router-dom";
const CustomerItem = forwardRef<HTMLDivElement, { customer: CustomerType }>(
  ({ customer }, ref) => {
    const navigate = useNavigate();
    // Generate derived status based on coin count for aesthetic purposes matching UI
    const status = customer.coinCount > 1000 ? "VIP" : (customer.coinCount > 100 ? "REGULAR" : "NEWBIE");
    const statusColors: any = {
      VIP: "bg-blue-100 text-blue-700",
      REGULAR: "bg-sky-100 text-sky-700",
      NEWBIE: "bg-slate-100 text-slate-600"
    };

    return (
      <div
        ref={ref}
        className="flex items-center justify-between bg-white p-4 sm:px-5 sm:py-4 rounded-[2rem] sm:rounded-full shadow-sm border border-gray-100/50 hover:shadow-md hover:-translate-y-0.5 transition-all w-full gap-3"
      >
        <div className="flex items-center gap-3 sm:gap-4 w-full min-w-0">
          {/* Avatar */}
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden shrink-0 border border-gray-100 shadow-sm">
            {customer.profileImage ? (
              <img src={customer.profileImage} alt={customer.username} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-blue-600 text-white font-bold text-lg">
                {customer.username?.charAt(0).toUpperCase() || customer.firstName?.charAt(0).toUpperCase() || "U"}
              </div>
            )}
          </div>

          {/* User Info */}
          <div className="flex flex-col gap-1 text-left min-w-0 w-full pr-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-gray-900 text-[15px] sm:text-base truncate max-w-[120px] sm:max-w-[200px]">
                {customer.username || customer.firstName}
              </span>
              <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${statusColors[status]}`}>
                {status}
              </span>
            </div>
            
            <div className="flex items-center gap-3 text-[11px] sm:text-xs font-bold text-gray-500 flex-wrap">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-3.5 h-3.5 rounded-full bg-blue-100 flex items-center justify-center">
                   <div className="w-1.5 h-1.5 rounded-full bg-blue-600"></div>
                </div>
                <span>{customer.coinCount || "0"} Coins</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <ShoppingBag className="w-3.5 h-3.5 text-gray-400 fill-gray-100" />
                <span>12 Purchases</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={(e) => {
            e.stopPropagation();
            navigate("/shop/loyalty/assign");
          }}
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#2563EB] hover:bg-blue-700 transition-colors flex items-center justify-center shrink-0 shadow-sm shadow-blue-200 cursor-pointer"
        >
          <Plus className="w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.5} />
        </button>
      </div>
    );
  }
);

export default CustomerItem;
