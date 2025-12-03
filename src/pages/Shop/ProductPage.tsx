
import ProductList from "@/components/Product/ProductList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const ProductPage = () => {
  return (
    <>
      <ProductAnalytics />
      <div className="overflow-hidden flex flex-col bg-[#F9FAFB] min-h-screen p-10 max-md:p-4 max-md:pb-10 max-sm:p-2 max-sm:pb-10">
        <span className="text-black text-xl font-semibold w-full mb-3">
          My Products
        </span>
        <ProductList />
      </div>
    </>
  );
};

export default ProductPage;
