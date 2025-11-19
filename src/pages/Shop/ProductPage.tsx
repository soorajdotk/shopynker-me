import AddButton from "@/components/Shop/AddButton";
import SheetWrapper from "@/components/ui/SheetWrapper";
import AddProduct from "@/components/Product/AddNewProduct";
import ProductList from "@/components/Product/ProductList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const ProductPage = () => {
  return (
    <div className="overflow-hidden flex flex-col gap-5 bg-[#F9FAFB] min-h-screen">
      <ProductAnalytics />
      <span className="text-black text-xl font-semibold w-full  p-10 max-md:p-4 max-sm:p-2">My Products</span>
      <ProductList />
      <SheetWrapper
        side="bottom"
        title="Add New Product"
        description="Fill in the details to add a new product"
        trigger={<AddButton text="Add Product" />}
        children={<AddProduct />}
      />
    </div>
  );
};

export default ProductPage;
