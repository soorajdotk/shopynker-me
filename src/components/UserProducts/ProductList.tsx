import ShopItemCard from "../Shop/ShopItemCard";
import ProductItem from "./ProductItem";

type ProsType = {
  name : String;
}
const ProductList = ({ name }: ProsType) => {
  return (
    <div>
      {name === "Product" && 
        <div className="grid grid-cols-2 gap-4">
          <ProductItem/>
          <ProductItem/>
          <ProductItem/>
          <ProductItem/>  
          <ProductItem/>
          <ProductItem/>
          <ProductItem/>
        </div>
      }
      
      {name === "Shop" && 
        <div className="flex flex-col gap-4">
          <ShopItemCard/>
          <ShopItemCard/>
          <ShopItemCard/>
          <ShopItemCard/>
          <ShopItemCard/>
          <ShopItemCard/>
          <ShopItemCard/>
        </div>
      }

    </div>
  );
};

export default ProductList;
