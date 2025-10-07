import { forwardRef } from "react";
import ActiveDot from "../ui/ActiveDot";
import ItemActions from "./ItemActions";
import { Heart, Star } from "lucide-react";
import UpdateProduct from "./UpdateProduct";
import { useAuth } from "@/context/AuthContext";
import { career_img } from "@/constants/ImageExport";
import type { ProductItemProps } from "./types/ProductFormData";
import { useShopProductActions } from "@/hooks/useShopProductActions";

const ProductItem = forwardRef<HTMLDivElement, { product: ProductItemProps }>(
  ({ product }, ref) => {
    const { user } = useAuth();
    const { moveInStock, moveOutOfStock, remove } = useShopProductActions();

    const handleStockChange = () => {
      if (product.stock > 0) {
        moveOutOfStock({ shopId: user?.publicId || "", productId: product.id });
      } else {
        moveInStock({
          shopId: user?.publicId || "",
          productId: product.id,
          stock: 1,
        });
      }
    };

    return (
      <div
        ref={ref as any}
        className="flex flex-col bg-[#fff] p-2 gap-2 w-full rounded-md"
      >
        <div className="flex  bg-[#F3F4F6] relative rounded-md">
          <img
            src={product.cover ? product.cover : career_img}
            alt=""
            className="w-32 h-32 object-cover select-none rounded-md"
          />

          <div className="flex flex-col gap-1 p-3">
            <span className="font-medium">{product.name}</span>
            <div>
              {product.offerPrice ? (
                <>
                  <span className="font-semibold">
                    &#8377; {product.offerPrice}
                  </span>
                  <span className="text-[#00000080] ml-2 line-through">
                    &#8377; {product.price}
                  </span>
                </>
              ) : (
                <span className="font-semibold">&#8377; {product.price}</span>
              )}
            </div>

            <div className="flex gap-2 items-center">
              <span className="font-semibold">4.2</span>
              <Star className="size-[18px] text-[#F1C644]" fill="#F1C644" />
              <span>(1K+)</span>
            </div>

            <div className="flex gap-2 items-center select-none">
              <Heart
                className={
                  "fill-red-500 text-red-500 size-[18px] cursor-pointer"
                }
              />
              <span>{product.favoritedCount}</span>
            </div>
          </div>

          <ActiveDot active={product.stock > 0} />
        </div>

        <ItemActions
          title={product.stock > 0 ? "Mark out of stock" : "Mark in stock"}
          text={product.stock > 0 ? "Mark out of stock" : "Mark in stock"}
          inStock={product.stock > 0 ? true : false}
          coverImage={product.cover || career_img}
          name={product.name}
          editForm={<UpdateProduct product={product} />}
          onClick={handleStockChange}
          Delete={() => {
            remove(product.id);
          }}
        />
      </div>
    );
  }
);

export default ProductItem;
