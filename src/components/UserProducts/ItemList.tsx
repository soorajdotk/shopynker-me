import { course_img } from "@/constants/ImageExport";
import ShopItem from "../Shop/ShopItem";
import ShopItemCard from "../Shop/ShopItemCard";
import ProductItem from "./ProductItem";

  type shopType = {
    publicId: string;
    name: string;
    username: string;
    defaultPrice: string;
    location: {
      latitude: number;
      longitude: number;
    };
    profileImage: string | null;
    profileUrl: string;
    created_at: string;
    distance: number;
  };

  type Shop = {
  name: string;
  username: string;
  publicId: string;
};

type productType = {
  id: number;
  name: string;
  image: string | null;
  category: string;
  price: number;
  offerPrice: number | null;
  stock: number;
  shop: Shop;
  isFavorited: boolean
};

type shopProductType= {
  cover: string | null;
  description: string;
  favoritedCount: number;
  id: number;
  images: string | null;
  name: string;
  offerPrice: number | null;
  price: number;
  stock: number;
  shopPublicId: string;
  isFavorited: boolean;
}


type ProsType = {
  name : String;
  data? : any
}

const ItemList = ({ name, data }: ProsType) => {
  return (
    <>
      {name === "Product" &&
        <div>
          { data.length > 0 ? 
            <div className="grid grid-cols-2 gap-4">
              {data.map((product:productType) => (
                <ProductItem
                  productId={product.id}
                  key={product.id}
                  productName={product.name}
                  offerPrice={product.offerPrice}
                  actualPrice={product.price}
                  images={product.image}
                  shopId={product.shop.publicId}
                  isFavorited={product.isFavorited}
                />
              ))}
            </div>
            :
            <div className="flex justify-center items-center h-full min-h-[200px]">
              <p className="text-gray-500">No products available</p>
            </div>
          }
        </div>
      }

      {name === "ShopProduct" &&
        <div>
          { data.length > 0 ? 
            <div className="grid grid-cols-2 gap-4">
              {data.map((shopProduct:shopProductType) => (
                <ProductItem
                  productId={shopProduct.id}
                  key={shopProduct.id}
                  productName={shopProduct.name}
                  offerPrice={shopProduct.offerPrice}
                  actualPrice={shopProduct.price}
                  images={shopProduct.cover}
                  shopId={shopProduct.shopPublicId}
                  isFavorited={shopProduct.isFavorited}
                />
              ))}
            </div>
            :
            <div className="flex justify-center items-center h-full min-h-[200px]">
              <p className="text-gray-500">No products available</p>
            </div>
          }
        </div>
      }
      
      {name === "Shop" && 
      <div>
          { data.length > 0 ? 
            <div className="flex flex-col gap-4">
              {data.map((shop:shopType) => (
                <ShopItemCard
                  key={shop.publicId}
                  shopId={shop.publicId}
                  shopName={shop.name}
                  image={shop.profileImage === null ? course_img : shop.profileImage}
                  distance={shop.distance}
                />
              ))}
            </div>
            :
            <div className="flex justify-center items-center h-full min-h-[200px]">
              <p className="text-gray-500">No products available</p>
            </div>
          }
        </div>
      }

    </>
  );
};

export default ItemList;
