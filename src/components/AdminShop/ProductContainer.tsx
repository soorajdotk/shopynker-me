import ActiveDot from "../ui/ActiveDot";
import { Heart, Star, Trash } from "lucide-react";
import ConfirmationBox from "../ui/ConfirmationBox";
import { career_img } from "@/constants/ImageExport";
import type { ProductItemProps } from "../Product/types/ProductFormData";
import useShopActions from "@/hooks/useShopActions";

const ProductContainer = ({
  product,
  shopId,
}: {
  product: ProductItemProps;
  shopId: string;
}) => {
  const { removeProduct, moveInStock, moveOutOfStock } = useShopActions();

  const handleStockChange = () => {
    if (product.stock > 0) {
      moveOutOfStock({ shopId, productId: product.id });
    } else {
      moveInStock({
        shopId,
        productId: product.id,
        stock: 1,
      });
    }
  };
  return (
    <div className="flex flex-col bg-[#fff] p-2 gap-2 w-full rounded-md justify-between">
      <div className="flex  bg-[#F3F4F6] relative rounded-md h-full">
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
              className={"fill-red-500 text-red-500 size-[18px] cursor-pointer"}
            />
            <span>{product.favoritedCount}</span>
          </div>
        </div>

        <ActiveDot active={product.stock > 0} />
      </div>

      <div className="flex gap-2 select-none">
        <div
          className="border-[#0000004D] border-2 cursor-pointer rounded-lg w-full text-center text-sm flex items-center justify-center hover:bg-[#F2F2F2] active:bg-[#d4d0d0]"
          onClick={() => handleStockChange()}
        >
          {product.stock > 0 ? "Mark Out of Stock" : "Mark In Stock"}
        </div>

        <ConfirmationBox
          trigger={
            <div className="border-[#0000004D] border-2 cursor-pointer rounded-lg p-2 hover:bg-[#F2F2F2] active:bg-[#d4d0d0]">
              <Trash className="size-4" />
            </div>
          }
          confirmText="Delete"
          title="Delete Product"
          description="Are you sure you want to delete this product? This action cannot be undone."
          onClick={() => removeProduct(product.id)}
        />
      </div>
    </div>
  );
};

export default ProductContainer;
