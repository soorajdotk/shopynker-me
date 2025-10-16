import OfferItem from "./OfferItem";
import { useAuth } from "@/context/AuthContext";
import ErrorRefetch from "../Error/ErrorRefetch";
import { useQuery } from "@tanstack/react-query";
import { getShopOffers } from "@/services/shop/rewards_api";
import type { OfferItemProps } from "./type/CreateOfferType";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";

const OfferItemList = () => {
  const { user } = useAuth();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["offers"],
    queryFn: () => getShopOffers(user?.publicId || ""),
  });

  return (
    <div className="flex flex-col gap-2 w-full mb-28 p-10 max-md:p-4 max-sm:p-2">
      {isError ? (
        <ErrorRefetch message="Error" onClick={refetch} />
      ) : isLoading ? (
        <ProductItemSkeleton />
      ) : (
        data.map((offer: OfferItemProps) => (
          <OfferItem key={offer.id} offer={offer} />
        ))
      )}
    </div>
  );
};

export default OfferItemList;
