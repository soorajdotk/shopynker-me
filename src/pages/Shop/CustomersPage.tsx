import CustomersList from "@/components/Customer/CustomersList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const CustomersPage = () => {
  return (
    <div className="overflow-hidden flex flex-col w-full bg-[#F9FAFB] min-h-screen">
      <ProductAnalytics />
      <CustomersList />
    </div>
  );
};

export default CustomersPage;
