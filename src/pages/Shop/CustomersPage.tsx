import CustomersList from "@/components/Customer/CustomersList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const CustomersPage = () => {
  return (
    <div className="p-10 max-md:p-4 max-sm:p-2 overflow-hidden flex flex-col gap-5 w-full bg-[#F9FAFB]">
      <ProductAnalytics />
      <CustomersList />
    </div>
  );
};

export default CustomersPage;
