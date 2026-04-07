import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/context/AuthContext";
import { getShopProductData } from "@/services/public/public_api";
import type { ProductItemProps } from "@/components/Product/types/ProductFormData";
import { nullImage } from "@/constants/ImageExport";
import { toast } from "react-toastify";
import SheetWrapper from "@/components/ui/SheetWrapper";
import { Plus, Trash2, CalendarDays, X, Pencil, EyeOff } from "lucide-react";
import AddNewProduct from "@/components/Product/CreateNewProduct";
import { useNavigate } from "react-router-dom";

// Helper Date Formatter for Badge
const formatDateBadge = (dateStr: string) => {
  if (!dateStr) return "TODAY";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" }).toUpperCase();
};

const TodaysSpecial = () => {
  const { user } = useAuth();
  const shopId = user?.publicId;
  const navigate = useNavigate();

  const {
    data: shopProduct,
    isLoading: isLoadingProducts,
  } = useQuery({
    queryKey: ["shop-product-data", shopId],
    queryFn: () => getShopProductData(shopId!),
    enabled: !!shopId,
  });

  // Mock data structure to store products with their special dates
  const [mockSpecialProducts, setMockSpecialProducts] = useState<{ [key: number]: { date: string, price: string } }>({});
  const [activeEditProductId, setActiveEditProductId] = useState<number | null>(null);
  const [todayPrice, setTodayPrice] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>("");

  // MOCKED for UI visualization
  const isLoadingSpecials = false;
  const specialProducts = shopProduct
    ? shopProduct.filter((p: ProductItemProps) => Object.keys(mockSpecialProducts).includes(String(p.id)))
      .map((p: any) => ({
        ...p,
        specialDate: mockSpecialProducts[p.id]?.date,
        specialPrice: mockSpecialProducts[p.id]?.price
      }))
    : [];
  const specialProductIds = Object.keys(mockSpecialProducts).map(id => parseInt(id));

  const addMutation = useMutation({
    mutationFn: async (data: { productId: number, date: string, price: string }): Promise<{ productId: number, date: string, price: string }> => {
      return new Promise((resolve) => setTimeout(() => resolve(data), 300));
    },
    onSuccess: (data) => {
      setMockSpecialProducts((prev) => ({
        ...prev,
        [data.productId]: { date: data.date, price: data.price }
      }));
      toast.success("Added to Today's Specials");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to add.");
    },
  });

  const removeMutation = useMutation({
    mutationFn: async (productId: number): Promise<number> => {
      return new Promise((resolve) => setTimeout(() => resolve(productId), 300));
    },
    onSuccess: (productId: number) => {
      setMockSpecialProducts((prev) => {
        const newState = { ...prev };
        delete newState[productId];
        return newState;
      });
      toast.info("Removed from Today's Specials");
    },
    onError: (error: any) => {
      toast.error(error?.response?.data?.message || "Failed to remove.");
    },
  });

  if (isLoadingProducts || isLoadingSpecials)
    return <div className="p-10 font-medium text-gray-500">Loading products...</div>;

  const availableProductsToPick = (shopProduct || []).filter(
    (p: ProductItemProps) => !specialProductIds.includes(p.id)
  );

  return (
    <div className="flex flex-col w-full bg-[#f8f9fc] min-h-screen">
      
      {/* App Header */}
      <div className="flex justify-between items-center w-full px-5 py-4 bg-[#f8f9fc] sticky top-0 z-20">
        <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-gray-800">
          <X size={22} className="stroke-[2.5]" />
        </button>
        <span className="font-bold text-[17px] text-gray-900 absolute left-1/2 -translate-x-1/2">
          Today's Special
        </span>
        
      </div>

      <div className="px-5 pb-24 max-w-lg mx-auto w-full">
        {/* Blue Hero Banner */}
        <div className="bg-blue-600 rounded-[24px] p-6 text-white text-center shadow-lg relative overflow-hidden mt-1 mb-6">
          <div className="relative z-10 flex flex-col items-center pt-2">
            <h2 className="text-[22px] font-extrabold mb-3 tracking-wide">Expand Your Menu</h2>
            <p className="text-blue-100/90 text-[14px] leading-relaxed mb-6 max-w-[280px] mx-auto font-medium">
              Ready to launch a new seasonal sensation? Add your latest creation to the platform and start tracking performance instantly.
            </p>
            
            <SheetWrapper
              side="bottom"
              title="Add a Product to Today's Special"
              description="Select from your existing inventory."
              className="md:max-w-2xl lg:max-w-4xl md:mx-auto md:rounded-t-2xl md:border-x md:border-t md:border-gray-200"
              trigger={
                <button className="bg-white text-blue-600 flex items-center justify-center gap-2.5 px-6 py-2.5 rounded-[12px] text-[15px] font-extrabold shadow-md hover:bg-gray-50 transition-colors w-[220px] outline-none">
                  <div className="bg-blue-600 text-white rounded-full p-0.5 shadow-sm">
                    <Plus size={16} strokeWidth={3} />
                  </div>
                  Add New Product
                </button>
              }
            >
              <div className="overflow-y-auto w-full" style={{ maxHeight: "calc(80dvh - 120px)" }}>
                <div className="p-4 flex flex-col gap-4">
                  {availableProductsToPick.length === 0 ? (
                    <p className="text-gray-500 text-center py-10 font-medium">
                      All your products are already in Today's Special or your inventory is empty!
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {availableProductsToPick.map((product: ProductItemProps) => {
                        const isEditing = activeEditProductId === product.id;
                        return (
                          <div
                            key={product.id}
                            className="flex flex-col border rounded-xl overflow-hidden shadow-sm p-3 bg-white gap-3"
                          >
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <img
                                  src={product.cover || nullImage}
                                  alt={product.name}
                                  className="w-16 h-16 object-cover rounded-md bg-gray-100"
                                />
                                <div className="flex flex-col">
                                  <span className="font-bold text-sm text-gray-900">{product.name}</span>
                                  <span className="text-gray-500 font-medium text-xs">
                                    ₹{product.offerPrice || product.price}
                                  </span>
                                </div>
                              </div>
                              {!isEditing ? (
                                <button
                                  onClick={() => {
                                    setActiveEditProductId(product.id);
                                    setTodayPrice(product.offerPrice ? String(product.offerPrice) : "");
                                    setSelectedDate("");
                                  }}
                                  className="bg-gray-100 hover:bg-gray-200 text-blue-600 font-bold px-4 py-1.5 rounded-full text-sm transition-colors"
                                >
                                  Add
                                </button>
                              ) : (
                                <button
                                  onClick={() => setActiveEditProductId(null)}
                                  className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold px-3 py-1.5 rounded-full text-sm transition-colors"
                                >
                                  Cancel
                                </button>
                              )}
                            </div>
                            {isEditing && (
                              <div className="flex flex-col gap-3 mt-2 pt-3 border-t border-gray-100">
                                <div className="flex items-center gap-2">
                                  <div className="flex-1">
                                    <label className="text-xs font-bold text-gray-600 mb-1 block">
                                      Today Price (₹)
                                    </label>
                                    <input
                                      type="number"
                                      value={todayPrice}
                                      onChange={(e) => setTodayPrice(e.target.value)}
                                      placeholder="Current Price: ₹"
                                      className="w-full border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                                    />
                                  </div>
                                  <button
                                    onClick={() => {
                                      if (selectedDate && todayPrice) {
                                        addMutation.mutate({
                                          productId: product.id,
                                          date: selectedDate,
                                          price: todayPrice
                                        });
                                        setActiveEditProductId(null);
                                        setSelectedDate("");
                                        setTodayPrice("");
                                      }
                                    }}
                                    disabled={addMutation.isPending || !todayPrice || !selectedDate}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-sm transition-colors mt-5 disabled:opacity-50"
                                  >
                                    {addMutation.isPending ? "Adding..." : "Confirm"}
                                  </button>
                                </div>
                                <div>
                                  <label className="text-xs font-bold text-gray-600 mb-1 block">Date</label>
                                  <input
                                    type="date"
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="w-full border rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                                  />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* "Create New Product" — below scrollable list */}
              <div className="border-t border-gray-100 p-4 bg-white w-full">
                <SheetWrapper
                  side="bottom"
                  title="Create New Product"
                  description="Fill in the details to add a new product"
                  trigger={
                    <button className="text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-[15px] font-bold w-full border-2 border-dashed border-blue-200 hover:border-blue-300 hover:bg-blue-50 transition-colors bg-white outline-none">
                      <Plus size={18} strokeWidth={3} />
                      Create New Product
                    </button>
                  }
                >
                  <AddNewProduct />
                </SheetWrapper>
              </div>
            </SheetWrapper>
          </div>
        </div>

        {/* Live Featured Items Section */}
        <div className="flex flex-col mb-10">
         
          <h3 className="text-[26px] font-[900] text-gray-900 tracking-tight mb-5 leading-none">
            Live Featured Items
          </h3>

          {specialProducts.length === 0 ? (
            <div className="text-center bg-white rounded-[24px] py-12 flex flex-col items-center justify-center text-gray-500 shadow-sm mt-0 border border-transparent">
              <SparklesIcon className="w-10 h-10 mb-3 text-gray-300" />
              <p className="font-bold text-[16px] text-gray-800 tracking-tight">No products featured yet.</p>
              <p className="text-[13px] mt-1 max-w-[220px] leading-relaxed font-medium text-gray-500">Add products above to see them in your spotlight.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {specialProducts.map((product: any) => (
                <div
                  key={product.id}
                  className="bg-white rounded-[20px] p-2.5 flex gap-3.5 shadow-sm border border-transparent hover:border-gray-100 transition-colors group"
                >
                  {/* Left: Image & Badge */}
                  <div className="relative w-[110px] h-[110px] sm:w-[130px] sm:h-[130px] shrink-0 rounded-[14px] overflow-hidden bg-zinc-900">
                    <img
                      src={product.cover ? product.cover : nullImage}
                      alt={product.name}
                      className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Date Badge over image */}
                    {product.specialDate && (
                      <div className="absolute top-1.5 left-1.5 bg-blue-600 text-white text-[9px] font-[900] px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm z-10 hidden sm:block">
                        {formatDateBadge(product.specialDate)}
                      </div>
                    )}
                    <div className="absolute top-1.5 left-1.5 bg-blue-600 text-white text-[9px] font-[900] px-1.5 py-0.5 rounded uppercase tracking-wider shadow-sm z-10 sm:hidden">
                       {formatDateBadge(product.specialDate)}
                    </div>
                     <div className="absolute bottom-1.5 left-1.5 bg-red-600 text-white text-[8px] font-[900] px-1.5 py-0.5 rounded uppercase tracking-wider shadow-md opacity-0"> {/* Hidden text block to simulate "SAFE WORK" on ribeye mock */}</div>
                  </div>

                  {/* Right: Info */}
                  <div className="flex flex-col flex-1 py-1 pr-1">
                    <div className="flex justify-between items-start mb-0.5">
                      <h4 className="font-[800] text-[16px] text-gray-900 leading-tight pr-2 line-clamp-2">
                        {product.name}
                      </h4>
                      <span className="font-[900] text-[15px] text-blue-700 shrink-0">
                        ${product.specialPrice || product.offerPrice || product.price}
                      </span>
                    </div>

                    <p className="text-[12px] text-gray-500 font-medium leading-[1.3] line-clamp-2 mt-0.5">
                      {product.description || "Fresh arugula, roasted squash, pomegranate seeds with aged balsamic."}
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-2">
                      {/* Status indicator */}
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] ml-0.5"></div>
                        <span className="text-[9px] font-[900] text-gray-800 tracking-wider">
                          ACTIVE SPOTLIGHT
                        </span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-1.5">
                        <button className="bg-[#f2f4f7] text-gray-700 w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-200 transition-colors">
                          <Pencil size={12} strokeWidth={2.5} />
                        </button>
                        <button 
                          onClick={() => removeMutation.mutate(product.id)}
                          disabled={removeMutation.isPending}
                          className="bg-[#f2f4f7] text-gray-700 w-7 h-7 rounded-[8px] flex items-center justify-center hover:bg-gray-200 transition-colors disabled:opacity-50"
                        >
                          <EyeOff size={13} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Performance Snapshot */}
        

      </div>
    </div>
  );
};

// Helper Icon for Empty State
const SparklesIcon = ({ className }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
    <path d="M5 3v4" />
    <path d="M19 17v4" />
    <path d="M3 5h4" />
    <path d="M17 19h4" />
  </svg>
);

export default TodaysSpecial;