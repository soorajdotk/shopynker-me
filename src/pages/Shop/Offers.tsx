import SheetWrapper from "@/components/ui/SheetWrapper";
import AddOfferBtn from "@/components/Offer/AddOfferBtn";
import AddOfferForm from "@/components/Offer/AddOfferForm";
import OfferItemList from "@/components/Offer/OfferItemList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";
import AssignCoin from "@/components/Coin/AssignCoin";

const Offers = () => {
  return (
    <div className="overflow-hidden flex flex-col gap-5 bg-[#F9FAFB]">
      <ProductAnalytics />

      <div className="flex flex-col gap-4 w-full border-b border-gray-100">
        {/* Header Row */}
        <div className="flex flex-wrap justify-between items-center w-full p-10 max-md:p-4 max-sm:p-2 gap-4">
          <h3 className="font-semibold text-xl">
            Loyalty & Offers
          </h3>

          <div className="flex items-center gap-4 max-sm:w-full max-sm:flex-col">
            <SheetWrapper
              side="bottom"
              title="Assign Coins to Customers"
              trigger={
                <button className="bg-[#2563EB] rounded-md flex items-center gap-2 text-white px-8 py-2.5 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95 max-sm:w-full">
                  Assign Coins
                </button>
              }
              children={<AssignCoin />}
            />

            <SheetWrapper
              side="bottom"
              title="Create Loyalty Offer"
              description="Set up new reward offer for your customers"
              trigger={<AddOfferBtn />}
              children={<AddOfferForm />}
            />
          </div>
        </div>
      </div>

      <OfferItemList />
    </div>
  );
};

export default Offers;