import AddButton from "@/components/Shop/AddButton";
import AddProduct from "@/components/Product/AddNewProduct";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ProductList from "@/components/Product/ProductList";
import ProductAnalytics from "@/components/Product/ProductAnalytics";

const ProductPage = () => {
  return (
    <>
      <ProductAnalytics />
      {/* <div className="overflow-hidden flex flex-col bg-[#F9FAFB] min-h-screen p-10 max-md:p-4 max-md:pb-10 max-sm:p-2 max-sm:pb-10">
        <div className="flex justify-start gap-16 items-center w-full mb-3">
          <span className="text-black text-xl font-semibold">
            My Products
          </span>
          <SheetWrapper
            side="bottom"
            title="Add New Product"
            description="Fill in the details to add a new product"
            trigger={<AddButton text="Add Product" />}
            children={<AddProduct />}
          />
        </div> */}

        <div className="flex flex-col gap-4 w-full border-b border-gray-100">
        {/* Header Row */}
        <div className="flex flex-wrap justify-between items-center w-full p-10 max-md:p-4 max-sm:p-2 gap-4">
          <h3 className="font-semibold text-xl">
            My Products
          </h3>

          <div className="flex items-center gap-4 max-sm:w-full max-sm:flex-col">
            <SheetWrapper
              side="bottom"
              title="Add New Product"
              description="Fill in the details to add a new product"
              trigger={
                <button className="bg-[#2563EB] rounded-md flex items-center gap-2 text-white px-8 py-2.5 text-sm justify-center select-none cursor-pointer hover:bg-blue-700 transition-colors active:scale-95 max-sm:w-full">
                  Add Product
                </button>
              }
              children={<AddProduct />}
            /></div></div>
        <ProductList />

      </div>

    </>
  );
};

export default ProductPage;
