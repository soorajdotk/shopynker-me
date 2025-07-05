import ProductItem from "./ProductItem";

const ProductList = () => {
  return (
    <div className="items-center flex flex-col">
      <h2 className="text-xl font-semibold w-full pt-4 pb-2">My Products</h2>
      <div className="flex flex-col gap-2 w-full">
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
      </div>
    </div>
  );
};

export default ProductList;
