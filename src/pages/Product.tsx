import SortButton from "@/components/Button/SortButton";
import SelectLocation from "@/components/Location/SelectLocation";
import SearchHeader from "@/components/Navbar/SearchHeader";
import ProductList from "@/components/UserProducts/ProductList";

const Product = () => {
  return (
    <section className="px-10 max-md:px-4 max-sm:px-2 overflow-hidden flex flex-col gap-5 w-full">
      <SelectLocation />
      <SearchHeader />
      <div className="flex gap-2">
        <SortButton />
        <SortButton />
      </div>

      <ProductList />
    </section>
  );
};

export default Product;
