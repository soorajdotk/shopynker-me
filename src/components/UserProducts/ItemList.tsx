import ProductItem from "./ProductItem";
import ShopItemCard from "../Shop/ShopItemCard";
import { course_img } from "@/constants/ImageExport";
import ShopItemShopPageSkeleton from "../Skeleton/ShopItemShopPageSkeleton";
import ProductPageItemSkeleton from "../Skeleton/ProductPageItemSkeleton";

/* ----------------------------------------------------------
   TYPE DEFINITIONS
---------------------------------------------------------- */

type ShopType = {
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

type ProductType = {
  id: number;
  name: string;
  description: string | null;
  price: string;
  category: string;
  offerPrice: string | null;
  image: string | null;
  isFavorited: boolean;
  shop: {
    publicId: string;
    name: string;
    username: string;
  };
};

type ShopProductType = {
  cover: string | null;
  description: string;
  favoritedCount: number;
  id: number;
  images: string | null;
  name: string;
  offerPrice: string | null;
  price: string;
  stock: number;
  shopPublicId: string;
  isFavorited: boolean;
};

/* ----------------------------------------------------------
   DISCRIMINATED UNION PROP TYPE
---------------------------------------------------------- */

type ItemListProps =
  | {
      name: "Product";
      data: ProductType[];
      isLoading: boolean;
      EmptyMessage: string;
      isError?: boolean;
      error?: string | null;
    }
  | {
      name: "ShopProduct";
      data: ShopProductType[];
      isLoading: boolean;
      EmptyMessage: string;
      isError?: boolean;
      error?: string | null;
    }
  | {
      name: "Shop";
      data: ShopType[];
      isLoading: boolean;
      EmptyMessage: string;
      isError?: boolean;
      error?: string | null;
    };

/* ----------------------------------------------------------
   COMPONENT
---------------------------------------------------------- */

const ItemList = ({
  name,
  data,
  isLoading,
  EmptyMessage,
  error,
  isError,
}: ItemListProps) => {
  /* --------------------
     PRODUCT LIST
  -------------------- */
  if (name === "Product") {
    return (
      <>
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ProductPageItemSkeleton key={idx} />
            ))}
          </div>
        ) : isError ? (
          <div className="flex justify-center items-center h-full">
            <p className="text-red-500">{error}</p>
          </div>
        ) : data.length === 0 ? (
          <div className="flex items-center justify-center h-full mb-5">
            <span className="text-gray-500">{EmptyMessage}</span>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {data.map((product) => (
              <ProductItem
                key={product.id}
                productId={product.id}
                productName={product.name}
                offerPrice={product.offerPrice}
                actualPrice={product.price}
                images={product.image}
                shopId={product.shop.publicId}
                isFavorited={product.isFavorited}
              />
            ))}
          </div>
        )}
      </>
    );
  }

  /* --------------------
     SHOP PRODUCT LIST
  -------------------- */
  if (name === "ShopProduct") {
    return (
      <>
        {isLoading ? (
          <div className="grid grid-cols-2 gap-4">
            {Array.from({ length: 4 }).map((_, idx) => (
              <ProductPageItemSkeleton key={idx} />
            ))}
          </div>
        ) : data.length === 0 ? (
          <div className="flex justify-center items-center h-[300px]">
            <p className="text-gray-500">{EmptyMessage}</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {data.map((shopProduct) => (
              <ProductItem
                key={shopProduct.id}
                productId={shopProduct.id}
                productName={shopProduct.name}
                offerPrice={shopProduct.offerPrice}
                actualPrice={shopProduct.price}
                images={shopProduct.cover}
                shopId={shopProduct.shopPublicId}
                isFavorited={shopProduct.isFavorited}
              />
            ))}
          </div>
        )}
      </>
    );
  }

  /* --------------------
     SHOP LIST
  -------------------- */
  return (
    <>
      {isLoading ? (
        <div className="flex flex-col gap-4">
          {Array.from({ length: 4 }).map((_, idx) => (
            <ShopItemShopPageSkeleton key={idx} />
          ))}
        </div>
      ) : isError ? (
        <div className="flex justify-center items-center h-full">
          <p className="text-red-500">{error}</p>
        </div>
      ) : data.length === 0 ? (
        <div className="flex justify-center items-center h-full mb-5">
          <p className="text-gray-500">{EmptyMessage}</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4 hover:cursor-pointer">
          {data.map((shop) => (
            <ShopItemCard
              key={shop.publicId}
              shopId={shop.publicId}
              shopName={shop.name}
              image={shop.profileImage ?? course_img}
              distance={shop.distance}
            />
          ))}
        </div>
      )}
    </>
  );
};

export default ItemList;
