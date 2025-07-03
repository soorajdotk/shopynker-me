import ProductItem from "./ProductItem";

const ProductList = () => {
  return (
    <div>
      <h2 className="text-xl font-semibold py-4">My Products</h2>
      <div className="flex flex-col gap-2">
        <ProductItem />
        <ProductItem />
        <ProductItem />
        <ProductItem />
      </div>
    </div>
  );
};

export default ProductList;
