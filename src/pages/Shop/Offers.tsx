import AddButton from "@/components/Shop/AddButton";
import AssignCoin from "@/components/Coin/AssignCoin";
import SheetWrapper from "@/components/ui/SheetWrapper";
import AddOfferBtn from "@/components/Offer/AddOfferBtn";
import AddOfferForm from "@/components/Offer/AddOfferForm";
import OfferItemList from "@/components/Offer/OfferItemList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const Offers = () => {
  return (
    <div className=" overflow-hidden flex flex-col gap-5 bg-[#F9FAFB]">
      <ProductAnalytics />
      <div className="flex flex-col gap-2 items-center w-full">
        <h3 className="font-semibold w-full p-10 max-md:p-4 max-sm:p-2">
          Loyalty & Offers
        </h3>
        <SheetWrapper
          side="bottom"
          title="Create Loyalty Offer"
          descpription="Set up new reward offer for your customers"
          trigger={<AddOfferBtn />}
          children={<AddOfferForm />}
        />
      </div>

      <OfferItemList />

      <SheetWrapper
        side="bottom"
        title="Assign Coins to Customers"
        trigger={<AddButton text="Assign Coins" />}
        children={<AssignCoin />}
      />
    </div>
  );
};

export default Offers;
