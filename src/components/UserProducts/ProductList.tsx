import ProductItem from "./ProductItem";

const ProductList = () => {
  return (
    <div className="grid max-sm:grid-cols-2 max-md:grid-cols-3 max-lg:grid-cols-4 max-xl:grid-cols-5 grid-cols-6 gap-4 max-sm:gap-1 max-md:gap-2">
      <ProductItem />
      <ProductItem />
      <ProductItem />
      <ProductItem />
    </div>
  );
};

export default ProductList;
