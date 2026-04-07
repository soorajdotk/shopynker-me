import ProductItem from "./ProductItem";
import ShopItemCard from "../Shop/ShopItemCard";
import ShopListItem from "../Shop/ShopListItem";
import { course_img1 } from "@/constants/ImageExport";
import ProductPageItemSkeleton from "../Skeleton/ProductPageItemSkeleton";
import { useTheme } from "@/context/ThemeContext";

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
    data?: ProductType[];
    isLoading: boolean;
    EmptyMessage: string;
    isError?: boolean;
    error?: string | null;
  }
  | {
    name: "ShopProduct";
    data?: ShopProductType[];
    isLoading: boolean;
    EmptyMessage: string;
    isError?: boolean;
    error?: string | null;
  }
  | {
    name: "Shop";
    data?: ShopType[];
    isLoading: boolean;
    EmptyMessage: string;
    isError?: boolean;
    error?: string | null;
  };

/* ----------------------------------------------------------
   COMPONENT
---------------------------------------------------------- */

const   ItemList = (props: ItemListProps & { viewMode?: "grid" | "list" }) => {
  const {
    name,
    data,
    isLoading,
    EmptyMessage,
    error,
    isError,
    viewMode = "grid",
  } = props;
  const { theme } = useTheme();

  /* --------------------
     PRODUCT LIST
  -------------------- */
  if (name === "Product") {
    const isActuallyLoading = isLoading || (!data && !isError);
    return (
      <>
        {isActuallyLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ProductPageItemSkeleton key={idx} />
            ))}
          </div>
        ) : isError ? (
          <div className="flex justify-center items-center h-full">
            <p className="text-red-500">{error}</p>
          </div>
        ) : !data || data.length === 0 ? (
          <div className="flex items-center justify-center h-full mb-5">
            <span className="text-gray-500">{EmptyMessage}</span>
          </div>
        ) : (
          <div className={
            theme.layout === "minimal"
              ? "flex flex-col gap-4 w-full"
              : "grid grid-cols-[repeat(auto-fit,minmax(max(150px,calc(100%/2-1rem)),1fr))] sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3 sm:gap-4 md:gap-6"
          }>
            {data.map((product) => (
              <div key={product.id} className={theme.layout === "minimal" ? "w-full" : "w-full max-w-md mx-auto h-full"}>
                <ProductItem
                  productId={product.id}
                  productName={product.name}
                  offerPrice={product.offerPrice}
                  actualPrice={product.price}
                  images={product.image}
                  shopId={product.shop.publicId}
                  isFavorited={product.isFavorited}
                />
              </div>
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
    const isActuallyLoading = isLoading || (!data && !isError);
    return (
      <>
        {isActuallyLoading ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {Array.from({ length: 4 }).map((_, idx) => (
              <ProductPageItemSkeleton key={idx} />
            ))}
          </div>
        ) : !data || data.length === 0 ? (
          <div className="flex justify-center items-center h-[300px]">
            <p className="text-gray-500">{EmptyMessage}</p>
          </div>
        ) : (
          <div className={
            theme.layout === "minimal"
              ? "flex flex-col gap-4 w-full"
              : "grid grid-cols-[repeat(auto-fit,minmax(max(150px,calc(100%/2-1rem)),1fr))] sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3 sm:gap-4 md:gap-6"
          }>
            {data.map((shopProduct) => (
              <div key={shopProduct.id} className={theme.layout === "minimal" ? "w-full" : "w-full max-w-md mx-auto h-full"}>
                <ProductItem
                  productId={shopProduct.id}
                  productName={shopProduct.name}
                  offerPrice={shopProduct.offerPrice}
                  actualPrice={shopProduct.price}
                  images={shopProduct.cover}
                  shopId={shopProduct.shopPublicId}
                  isFavorited={shopProduct.isFavorited}
                />
              </div>
            ))}
          </div>
        )}
      </>
    );
  }

  /* --------------------
     SHOP LIST
  -------------------- */
  const isActuallyLoading = isLoading || (!data && !isError);

  return (
    <>
      {isActuallyLoading ? (
        <div className="grid grid-cols-[repeat(auto-fit,minmax(max(150px,calc(100%/2-1rem)),1fr))] sm:grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-3 sm:gap-4 md:gap-6">
          {Array.from({ length: 6 }).map((_, idx) => (
            <ProductPageItemSkeleton key={idx} />
          ))}
        </div>
      ) : isError ? (
        <div className="flex justify-center items-center h-full">
          <p className="text-red-500">{error}</p>
        </div>
      ) : !data || data.length === 0 ? (
        <div className="flex items-center justify-center h-full mb-5">
          <span className="text-gray-500">{EmptyMessage}</span>
        </div>
      ) : (
        <div className={viewMode === "list" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4 w-full" : "grid grid-cols-[repeat(auto-fit,minmax(max(150px,calc(100%/2-1rem)),1fr))] sm:grid-cols-[repeat(auto-fit,minmax(320px,1fr))] gap-4 sm:gap-6 md:gap-8"}>
          {data.map((shop) => (
            <div key={shop.publicId} className="w-full h-full">
              {viewMode === "list" ? (
                <ShopListItem
                  shopId={shop.publicId}
                  shopName={shop.name}
                  image={shop.profileImage ?? course_img1}
                  distance={shop.distance}
                />
              ) : (
                <ShopItemCard
                  shopId={shop.publicId}
                  shopName={shop.name}
                  image={shop.profileImage ?? course_img1}
                  distance={shop.distance}
                />
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ItemList;
