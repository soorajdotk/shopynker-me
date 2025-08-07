import AssignCoin from "@/components/Coin/AssignCoin";
import CustomersList from "@/components/Customer/CustomersList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";
import AddButton from "@/components/Shop/AddButton";
import SheetWrapper from "@/components/ui/SheetWrapper";
import { Loader } from "lucide-react";

const CustomersPage = () => {
  return (
    <div className="p-10 max-md:p-4 max-sm:p-2 overflow-hidden flex flex-col gap-5 w-full bg-[#F9FAFB] min-h-screen">
      <ProductAnalytics />
      <CustomersList />
      <SheetWrapper
        title="Assign Coins to Customers"
        side="bottom"
        trigger={<AddButton icon={Loader} text="Assign Coins" />}
        children={<AssignCoin />}
      />
    </div>
  );
};

export default CustomersPage;
