import OfferItem from "./OfferItem";
import { useQuery } from "@tanstack/react-query";
import { getShopOffers } from "@/services/shop/rewards_api";
import { useAuth } from "@/context/AuthContext";

const OfferItemList = () => {
  const { user } = useAuth();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["offers"],
    queryFn: () => getShopOffers(user.publicId),
  });

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error</div>;

  console.log(data);

  return (
    <div className="flex flex-col gap-2 w-full mb-28 p-10 max-md:p-4 max-sm:p-2">
      {data.map((offer: any) => (
        <OfferItem key={offer.id} offer={offer} />
      ))}
    </div>
  );
};

export default OfferItemList;
