import AddUser from "@/components/Add User/AddUser";
import AddButton from "@/components/Shop/AddButton";
import SheetWrapper from "@/components/ui/SheetWrapper";
import CustomersList from "@/components/Customer/CustomersList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const CustomersPage = () => {
  return (
    <div className="overflow-hidden flex flex-col gap-5 w-full bg-[#F9FAFB] min-h-screen">
      <ProductAnalytics />
      <CustomersList />
      <SheetWrapper
        title="Add New User"
        side="bottom"
        trigger={<AddButton  text="Add User" />}
        children={<AddUser />}
      />
    </div>
  );
};

export default CustomersPage;
