import EmptyData from "../Error/EmptyData";
import { useParams } from "react-router-dom";
import OfferContainer from "./OfferContainer";
import { useQuery } from "@tanstack/react-query";
import ErrorRefetch from "../Error/ErrorRefetch";
import { getShopOffers } from "@/services/shop/rewards_api";
import ProductItemSkeleton from "../Skeleton/ProductItemSkeleton";
import type { OfferItemProps } from "../Offer/type/CreateOfferType";

const ShopOffers = () => {
  const { shopId } = useParams();
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["shopOffers"],
    queryFn: () => getShopOffers(shopId!),
  });
  return (
    <div className="flex flex-col gap-3 max-sm:p-2 p-4 w-full bg-[#EEEEEE] min-h-screen">
      <h1 className="text-4xl font-medium w-full py-3">Offers</h1>

      {data.length === 0 ? (
        <EmptyData text={"No Products Found"} />
      ) : isError ? (
        <ErrorRefetch message="Something went wrong" onClick={refetch} />
      ) : (
        <div className="grid grid-cols-3 gap-4">
          {isLoading ? (
            <>
              <ProductItemSkeleton />
              <ProductItemSkeleton />
              <ProductItemSkeleton />
            </>
          ) : (
            data.map((offer: OfferItemProps) => (
              <OfferContainer key={offer.id} offer={offer} shopId={shopId!} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ShopOffers;
