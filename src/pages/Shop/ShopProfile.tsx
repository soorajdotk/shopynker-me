import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Bell, Plus, Search, Filter, Edit2, Clock, Tag, Crown, Settings, QrCode } from "lucide-react";
import ShopQr from "@/components/Shop/ShopQr";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import ShopInfo from "@/components/Shop/ShopInfo";
import { shopynker_logo } from "@/constants/IconExport";
import { shopAnalytics } from "@/services/shop/shop_api";
import { getShopCoinRecipients } from "@/services/shop/coin_api";
import { getShopProducts } from "@/services/shop/products_api";
import ShopLogoName from "@/components/Shop/ShopLogoName";
import ErrorRefetch from "@/components/Error/ErrorRefetch";
import ShopStatusChange from "@/components/Shop/ShopStatusChange";
import ShopProfileSkeleton from "@/components/Skeleton/ShopProfileSkeleton";
import { SHOP_REFERRAL_CODES } from "@/constants/shopReferralCodes";
import UpdateProduct from "@/components/Product/UpdateProduct";
import { Sheet, SheetContent, SheetHeader, SheetTitle,SheetTrigger } from "@/components/ui/sheet";
import { LogOut } from "lucide-react";
const ShopProfile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [showQr, setShowQr] = useState<boolean>(false);

  const shopId = user?.publicId || "";

  // Analytics query
  const { data: analyticsData, isLoading: isAnalyticsLoading, isError: isAnalyticsError, refetch: refetchAnalytics } = useQuery({
    queryKey: ["shopanalytics", shopId],
    queryFn: () => shopAnalytics(shopId),
    enabled: !!shopId,
  });

  // Recent coin assigned users query
  const { data: coinRecipientsData, isLoading: isCoinsLoading } = useQuery({
    queryKey: ["shopCoinRecipients", shopId, 3],
    queryFn: () => getShopCoinRecipients({ limit: 3, page: 1, search: "" }),
    enabled: !!shopId,
  });


  const { data: productsData, isLoading: isProductsLoading } = useQuery({
    queryKey: ["shopProducts", shopId, 4],
    queryFn: () => getShopProducts({ limit: 4, page: 1, search: "" }, shopId),
    enabled: !!shopId,
  });


  const { logout } = useAuth();

  const referenceCode =
    SHOP_REFERRAL_CODES[shopId] ||
    analyticsData?.referenceCode ||
    shopId ||
    "";

  if (isAnalyticsLoading) return <ShopProfileSkeleton />;

  const recentUsers = coinRecipientsData?.data || [];
  const inventoryProducts = productsData?.data || [];
  console.log("recentUsers:", JSON.stringify(recentUsers, null, 2));
  return (
    <div className="flex flex-col gap-6 max-sm:p-4 p-6 items-center w-full bg-[#f8f9fb] mb-15 min-h-screen">
      
      {/* Existing Header */}
      <div className="w-full flex items-center justify-between pb-2">
        <div className="flex items-center gap-3">
          <img
            src={analyticsData?.profileImageUrl || shopynker_logo}
            alt="shop logo"
            className="w-12 h-12 rounded-full object-cover shadow-sm border border-gray-100"
          />
          <h1 className="text-xl font-bold text-gray-900 truncate max-w-[150px] sm:max-w-[200px]">
            {analyticsData?.name || "Shop"}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* QR Toggle Button */}
          <button 
            onClick={() => setShowQr(!showQr)}
            className={`rounded-full w-10 h-10 flex items-center justify-center transition-all ${
              showQr 
                ? 'bg-blue-100 text-blue-600 shadow-sm' 
                : 'bg-[#EDEDED] text-gray-700 hover:bg-gray-200 active:bg-gray-300'
            }`}
          >
            <QrCode className="w-5 h-5" />
          </button>
          <Sheet>
            <SheetTrigger asChild>
              <button className="bg-[#EDEDED] rounded-full w-10 h-10 flex items-center justify-center hover:bg-gray-200 active:bg-gray-300 cursor-pointer">
                <div className="flex flex-col gap-[5px] items-center justify-center">
                  <span className="w-5 h-[2px] bg-gray-700 rounded-full block"></span>
                  <span className="w-5 h-[2px] bg-gray-700 rounded-full block"></span>
                  <span className="w-5 h-[2px] bg-gray-700 rounded-full block"></span>
                </div>
              </button>
            </SheetTrigger>
    <SheetContent side="right" className="w-64 bg-white p-6 flex flex-col gap-4">
      <SheetHeader>
        <SheetTitle className="text-left text-lg font-bold">Menu</SheetTitle>
      </SheetHeader>

      <Link
        to="/shop/subscription"
        className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-100 transition-colors"
      >
        <div className="w-9 h-9 bg-indigo-50 rounded-full flex items-center justify-center">
          <Crown className="w-4 h-4 text-indigo-600" />
        </div>
        <span className="font-semibold text-gray-800">Upgrade</span>
      </Link>

      <button
        onClick={() => navigate("/shop/notification")}
        className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-100 transition-colors w-full text-left"
      >
        <div className="w-9 h-9 bg-blue-50 rounded-full flex items-center justify-center">
          <Bell className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
        </div>
        <span className="font-semibold text-gray-800">Notifications</span>
      </button>

      <Link
        to="/shop/settings"
        className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-100 transition-colors"
      >
        <div className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center">
          <Settings className="w-4 h-4 text-gray-600" />
        </div>
        <span className="font-semibold text-gray-800">Settings</span>
      </Link>
    <div
                    onClick={() => logout()}
                    className="flex items-center gap-4 w-full cursor-pointer hover:bg-red-50 p-3 rounded-lg transition-colors text-red-600"
                  >
                    <LogOut className="size-6" />
                    <span className="text-[17px] font-medium">Logout</span>
                  </div>
    </SheetContent>
  </Sheet>
  </div>
</div>

      {isAnalyticsError ? (
        <ErrorRefetch
          message="Something went wrong"
          onClick={() => refetchAnalytics()}
        />
      ) : (
        <div className="w-full flex flex-col gap-8 max-w-2xl mx-auto">
          
          <div className="flex flex-col gap-3">
            <div
              className={`flex flex-col bg-[#ffffff] rounded-2xl w-full transition-all duration-500 ease-in-out overflow-hidden shadow-sm relative ${
                showQr ? "max-h-[800px] opacity-100 p-5 mt-0 gap-4 border border-gray-100" : "max-h-0 opacity-0 p-0 m-0 gap-0 border-transparent"
              }`}
            >
              <div 
                className={`absolute top-4 right-4 cursor-pointer z-10 transition-opacity duration-300 ${showQr ? "opacity-100" : "opacity-0"}`} 
                onClick={(e) => { e.stopPropagation(); setShowQr(false); }}
              >
                 <span className="text-gray-400 font-bold hover:text-gray-700 text-2xl">&times;</span>
              </div>

              <ShopLogoName
                showQr={true}
                shopName={analyticsData?.name || "Shop"}
                shopIcon={analyticsData?.profileImageUrl}
              />
              
              <ShopQr showQr={true} referenceCode={referenceCode} url={analyticsData?.profileUrl} />
            </div>
            
            <ShopStatusChange shopId={shopId} />
          </div>

          {/* Action Buttons */}
          <div className="flex w-full gap-2">
            <button 
              onClick={() => navigate("/shop/products")}
              className="flex-1 bg-[#4A3AFF] hover:bg-[#3D2FA5] transition-colors rounded-3xl p-3 flex flex-col items-center justify-center gap-3 text-white shadow-lg shadow-indigo-200/50 outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Plus className="w-6 h-6" />
              </div>
              <span className="font-semibold text-[15px]">Product</span>
            </button>
            <button 
              onClick={() => navigate("/shop/loyalty/assign")}
              className="flex-1 bg-[#37B7FF] hover:bg-[#2CA0E3] transition-colors rounded-3xl p-3 flex flex-col items-center justify-center gap-3 text-white shadow-lg shadow-sky-200/50 outline-none"
            >
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                <Tag className="w-5 h-5" fill="currentColor" />
              </div>
              <span className="font-semibold text-[15px]">Assign Coins</span>
            </button>
          </div>

          {/* Customer Vault */}
          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center px-1">
              <h2 className="text-[22px] font-bold text-gray-900 tracking-tight">Customer Vault</h2>
              <Link to="/shop/loyalty/assign" className="text-blue-700 font-bold text-sm hover:underline">View All</Link>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x" style={{ scrollbarWidth: 'none' }}>
              {isCoinsLoading ? (
                <div className="flex gap-4">
                  {[1, 2, 3].map(i => <div key={i} className="w-36 h-48 bg-white rounded-3xl animate-pulse shrink-0 border border-gray-100"></div>)}
                </div>
              ) : recentUsers.length > 0 ? (
                recentUsers.map((item: any) => (
                  <div key={item.id} className="bg-white rounded-[2rem] p-5 flex flex-col items-center justify-center gap-3 min-w-[150px] shadow-sm shrink-0 snap-start border border-gray-100/50">
                    <div className="relative">
                      {item.user?.profileImage ? (
                        <img src={item.user.profileImage} alt="" className="w-16 h-16 rounded-full object-cover shadow-sm bg-gray-50" />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-white font-semibold text-xl shadow-sm">
                          {item.user?.firstName?.charAt(0) || "?"}{item.user?.lastName?.charAt(0) || ""}
                        </div>
                      )}
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-100 rounded-full border-[3px] border-white flex items-center justify-center">
                        <span className="text-[10px] text-blue-600 font-bold">✓</span>
                      </div>
                    </div>
                    <div className="text-center mt-1">
                      <h3 className="font-bold text-gray-900 text-[15px] truncate w-24">
                        {item.user?.firstName} {item.user?.lastName ? `${item.user.lastName.charAt(0)}.` : ""}
                      </h3>
                      <div className="flex items-center justify-center gap-1 mt-1">
                        <span className="text-orange-400 font-bold text-sm">⛃</span>
                        <span className="text-[11px] font-bold text-gray-600 tracking-wide">{item.purchaseAmount || "0"} COINS</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="w-full text-center py-8 text-gray-500 bg-white rounded-3xl border border-gray-100 text-sm">
                  No customers assigned yet.
                </div>
              )}
            </div>
          </div>

          {/* Live Inventory */}
          <div className="flex flex-col gap-4 -mt-2">
            <div className="flex justify-between items-center px-1">
              <h2 className="text-[22px] font-bold text-gray-900 tracking-tight">Live Inventory</h2>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full bg-gray-200/60 flex items-center justify-center hover:bg-gray-300 transition-colors">
                  <Search className="w-5 h-5 text-gray-600" />
                </button>
                <button className="w-10 h-10 rounded-full bg-gray-200/60 flex items-center justify-center hover:bg-gray-300 transition-colors">
                  <Filter className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-2 gap-4">
              {isProductsLoading ? (
                <div className="col-span-2 flex justify-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                </div>
              ) : inventoryProducts.length > 0 ? (
                inventoryProducts.map((product: any) => (
                  <div key={product.id} className="bg-white rounded-[2rem] p-3 flex flex-col gap-3 shadow-sm border border-gray-100/50 pb-4">
                    <div className="relative aspect-square w-full rounded-3xl bg-gray-50 overflow-hidden">
                      {product.cover ? (
                        <img
                         src={product.cover} 
                        alt={product.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-semibold">No Image</div>
                      )}
                      
                      {/* Edit Button + UpdateProduct Modal */}
<Sheet>
  <SheetTrigger asChild>
    <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 active:bg-gray-100 transition-all z-10">
      <Edit2 className="w-4 h-4 text-blue-600" />
    </button>
  </SheetTrigger>
  <SheetContent side="bottom" className="rounded-t-3xl bg-white">
    <SheetHeader>
      <SheetTitle className="flex items-center justify-center">Edit Product</SheetTitle>
    </SheetHeader>
    <UpdateProduct product={product} />
  </SheetContent>
</Sheet>
                    </div>
                    <div className="px-2 pt-1">
                      <h3 className="font-bold text-gray-900 text-[15px] truncate">{product.name}</h3>
                      <div className="mt-2.5 bg-blue-50/80 w-fit px-3 py-1.5 rounded-lg">
                        <span className="text-[10px] font-extrabold text-blue-600 tracking-widest uppercase">PRICE {product.offerPrice || 0}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 text-gray-500 text-center py-8 bg-white rounded-3xl border border-gray-100 text-sm">
                  No products in inventory.
                </div>
              )}
            </div>
          </div>

          {/* Today's Specials (Static) */}
          <div className="flex flex-col gap-5 mt-2">
            <h2 className="text-[22px] font-bold text-gray-900 tracking-tight px-1">Today's Specials</h2>
            <div className="flex flex-col gap-4">
              
              {/* Card 1 */}
              <div className="flex items-center bg-white rounded-[2.5rem] p-4 shadow-sm border border-gray-100/50 relative overflow-hidden">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-8 bg-[#F8F9FB] rounded-r-2xl"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-8 bg-[#F8F9FB] rounded-l-2xl"></div>
                
                <div className="bg-indigo-50/60 rounded-3xl p-4 flex flex-col items-center justify-center w-[100px] h-[100px] shrink-0 border border-indigo-50">
                  <span className="text-2xl font-black text-indigo-600 tracking-tight">20%</span>
                  <span className="text-[9px] font-extrabold text-indigo-400 tracking-widest uppercase mt-0.5">OFF</span>
                </div>
                
                <div className="ml-5 flex-1 py-2">
                  <h3 className="font-bold text-gray-900 text-[17px] leading-tight mb-2.5">Weekend<br />Flash Sale</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="bg-red-100 rounded-full p-1 border border-red-200">
                      <Clock className="w-2.5 h-2.5 text-red-600 stroke-[3]" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-600 tracking-wide">Exp: 2h 14m</span>
                  </div>
                </div>
                
                <button className="bg-[#F0F2F5] hover:bg-gray-200 transition-colors text-gray-600 text-[9px] font-extrabold tracking-widest px-4 py-2.5 rounded-full shrink-0 mr-2">
                  DEACTIVATE
                </button>
              </div>

              {/* Card 2 */}
              <div className="flex items-center bg-white rounded-[2.5rem] p-4 shadow-sm border border-gray-100/50 relative overflow-hidden">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-8 bg-[#F8F9FB] rounded-r-2xl"></div>
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-8 bg-[#F8F9FB] rounded-l-2xl"></div>
                
                <div className="bg-sky-100/40 rounded-3xl p-4 flex flex-col items-center justify-center w-[100px] h-[100px] shrink-0 border border-sky-50">
                  <span className="text-2xl font-black text-gray-900 tracking-tight">B1G1</span>
                  <span className="text-[9px] font-extrabold text-gray-500 tracking-widest uppercase mt-0.5">FREE</span>
                </div>
                
                <div className="ml-5 flex-1 py-2">
                  <h3 className="font-bold text-gray-900 text-[17px] leading-tight mb-2.5">Midnight<br />Craze Deal</h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className="bg-gray-100 rounded-full p-1 border border-gray-200">
                      <Clock className="w-2.5 h-2.5 text-gray-600 stroke-[3]" />
                    </div>
                    <span className="text-[11px] font-bold text-gray-600 tracking-wide">Exp: 5h 42m</span>
                  </div>
                </div>
                
                <button className="bg-[#F0F2F5] hover:bg-gray-200 transition-colors text-gray-600 text-[9px] font-extrabold tracking-widest px-4 py-2.5 rounded-full shrink-0 mr-2">
                  DEACTIVATE
                </button>
              </div>

            </div>
          </div>

          {/* Analytics Block placed at the very bottom as requested */}
          <div className="mt-4 pb-10">
            <h2 className="text-xl font-bold text-gray-900 px-1 mb-4 tracking-tight">Analytics</h2>
            <ShopInfo
              coinsDistributed={analyticsData?.coinsDistributed || 0}
              followers={analyticsData?.followers || 0}
              profileViews={analyticsData?.profileViews || 0}
              totalProducts={analyticsData?.totalProducts || 0}
            />
          </div>
                
        </div>
      )}
    </div>
  );
};

export default ShopProfile;
