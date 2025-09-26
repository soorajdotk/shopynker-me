import { useState } from "react";
import { toast } from "react-toastify";
import { useQuery } from "@tanstack/react-query";
import ToggleButton from "../Button/ToggleButton";
import { isShopOpen, toggleShopClose } from "@/services/shop/shop_settings";

const ShopStatusChange = ({ shopId }: { shopId: string }) => {
  const [isToggling, setIsToggling] = useState(false);

  const {
    data: isOpenFetched,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["shopStatus", shopId], // Add shopId for unique caching
    queryFn: () => isShopOpen(shopId),
  });

  // Fix: Use the current state instead of expecting a parameter
  const toggleShopClosedDay = async () => {
    try {
      setIsToggling(true);
      const newState = isOpenFetched; // Calculate new state from current
      await toggleShopClose({
        shopId: shopId,
        dayOfWeek: new Date().getDay(),
        isClosedToday: newState, // Use calculated state
      });
    } catch (error) {
      setIsToggling(false);
      toast.error("Error changing shop status");
    } finally {
      setIsToggling(false);
      refetch();
    }
  };

  console.log(isOpenFetched, "isOpenFetched");

  return (
    <div className="bg-[#fff] w-full select-none p-5 rounded-xl flex flex-col gap-2">
      <span className="text-[#00000080] text-sm">Current Status</span>
      <div className="flex justify-between items-center">
        {isLoading ? (
          <span className="text-[#000000] font-semibold">Loading...</span>
        ) : isError ? (
          <span className="text-[#000000] font-semibold">
            Error loading status
          </span>
        ) : (
          <>
            <span className="text-[#000000] font-semibold">
              Shop is {isOpenFetched ? "open" : "closed"}
            </span>
            <ToggleButton
              onClick={toggleShopClosedDay}
              open={isOpenFetched}
              disabled={isToggling} // Disable during toggle operation
            />
          </>
        )}
      </div>
    </div>
  );
};

export default ShopStatusChange;
