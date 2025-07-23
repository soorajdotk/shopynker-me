import OfferItem from "./OfferItem";

const OfferItemList = () => {
  return (
    <div className="flex flex-col gap-2 w-full">
      <OfferItem />
      <OfferItem />
      <OfferItem />
    </div>
  );
};

export default OfferItemList;
