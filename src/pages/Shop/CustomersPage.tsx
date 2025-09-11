import { Loader } from "lucide-react";
import AddButton from "@/components/Shop/AddButton";
import AssignCoin from "@/components/Coin/AssignCoin";
import SheetWrapper from "@/components/ui/SheetWrapper";
import CustomersList from "@/components/Customer/CustomersList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const CustomersPage = () => {
  return (
    <div className="overflow-hidden flex flex-col gap-5 w-full bg-[#F9FAFB] min-h-screen">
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
