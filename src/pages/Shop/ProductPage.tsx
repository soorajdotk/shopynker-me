import AddProduct from "@/components/Product/AddProduct";
import ProductAnalytics from "@/components/Product/ProductAnalytics";
import ProductList from "@/components/Product/ProductList";
import AddButton from "@/components/Shop/AddButton";
import SheetWrapper from "@/components/ui/SheetWrapper";

const ProductPage = () => {
  return (
    <div className="p-10 max-md:p-4 max-sm:p-2 overflow-hidden flex flex-col gap-5 bg-[#F9FAFB]">
      <ProductAnalytics />
      <SheetWrapper
        side="bottom"
        title="Add New Product"
        descpription="Fill in the details to add a new product to your store"
        trigger={<AddButton text="Add Product" />}
        children={<AddProduct />}
      />
      <ProductList />
    </div>
  );
};

export default ProductPage;
