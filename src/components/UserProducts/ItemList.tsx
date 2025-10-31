import ProductItem from "./ProductItem";
import ShopItemCard from "../Shop/ShopItemCard";
import { course_img } from "@/constants/ImageExport";
import ShopItemShopPageSkeleton from "../Skeleton/ShopItemShopPageSkeleton";
import ProductPageItemSkeleton from "../Skeleton/ProductPageItemSkeleton";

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
  isFavorited: boolean;
};

type shopProductType = {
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
};

type ProsType = {
  name: string;
  data: any;
  isLoading: boolean;
  EmptyMessage: string;
  isError?: boolean;
  error?: string | null;
};

const ItemList = ({
  name,
  data,
  isLoading,
  EmptyMessage,
  error,
  isError,
}: ProsType) => {
  console.log(isLoading);
  return (
    <>
      {/* -------- Product Section -------- */}
      {name === "Product" && (
        <>
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4">
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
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
            <div className="grid grid-cols-2 gap-4">
              {data?.map((product: productType) => (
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
      )}

      {/* -------- ShopProduct Section -------- */}
      {name === "ShopProduct" && (
        <>
          {isLoading ? (
            <div className="grid grid-cols-2 gap-4">
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
              <ProductPageItemSkeleton />
            </div>
          ) : data.length === 0 ? (
            <div className="flex justify-center items-center h-[300px]">
              <p className="text-gray-500">{EmptyMessage}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {data?.map((shopProduct: shopProductType) => (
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
      )}

      {/* -------- Shop Section -------- */}
      {name === "Shop" && (
        <>
          {isLoading ? (
            <div className="flex flex-col gap-4">
              <ShopItemShopPageSkeleton />
              <ShopItemShopPageSkeleton />
              <ShopItemShopPageSkeleton />
              <ShopItemShopPageSkeleton />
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
            <div className="flex flex-col gap-4">
              {data?.map((shop: shopType) => (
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
      )}
    </>
  );
};

export default ItemList;
