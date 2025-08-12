import { useQuery } from "@tanstack/react-query";
import { isShopOpen, toggleShopClose } from "@/services/shop/shop_settings";
import { useAuth } from "@/context/AuthContext";
import ToggleButton from "../Button/ToggleButton";

const ShopStatusChange = () => {
  const { user } = useAuth();

  const {
    data: isOpenFetched,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["shopStatus"],
    queryFn: () => isShopOpen(user.publicId),
  });

  console.log(isOpenFetched, "isOpen");

  const toggleShopClosedDay = async (isOpen: boolean) => {
    await toggleShopClose({
      shopId: user.publicId,
      dayOfWeek: new Date().getDay(),
      isClosedToday: !isOpen,
    });
    refetch();
  };

  return (
    <div className="bg-[#fff] w-full select-none p-5 rounded-xl flex flex-col gap-2">
      <span className="text-[#00000080] text-sm">Current Status</span>
      <div className="flex justify-between items-center">
        {isLoading ? (
          <span className="text-[#000000] font-semibold ">Loading...</span>
        ) : isError ? (
          <span className="text-[#000000] font-semibold ">Error</span>
        ) : (
          <>
            <span className="text-[#000000] font-semibold ">
              Shop is Open
            </span>
            <ToggleButton onClick={toggleShopClosedDay} open={isOpenFetched} />
          </>
        )}
      </div>
    </div>
  );
};

export default ShopStatusChange;
