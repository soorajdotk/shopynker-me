// import { forwardRef } from "react";
// import ActiveDot from "../ui/ActiveDot";
// import ItemActions from "./ItemActions";
// import { Heart, Star } from "lucide-react";
// import UpdateProduct from "./UpdateProduct";
// import { nullImage } from "@/constants/ImageExport";
// import type { ProductItemProps } from "./types/ProductFormData";
// import { useShopProductActions } from "@/hooks/useShopProductActions";

// const ProductItem = forwardRef<
//   HTMLDivElement,
//   { product: ProductItemProps; shopPublicId?: string }
// >(({ product, shopPublicId = "" }, ref) => {
//   const { moveInStock, moveOutOfStock, remove } = useShopProductActions();

//   const handleStockChange = () => {
//     if (product.stock > 0) {
//       moveOutOfStock({
//         shopId: shopPublicId,
//         productId: product.id,
//       });
//     } else {
//       moveInStock({
//         shopId: shopPublicId,
//         productId: product.id,
//         stock: 1,
//       });
//     }
//   };

//   return (
//     <div
//       ref={ref}
//       className="flex flex-col bg-[var(--color-)] text-[var(--color-secondary)] gap-2 w-full rounded-[16px] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group overflow-hidden"
//     >
//       <div className="flex flex-col relative w-full h-[120px] rounded-t-[16px] overflow-hidden shrink-0">
//         <img
//           src={product.cover ? product.cover : nullImage}
//           alt=""
//           className="w-full h-full object-cover select-none group-hover:scale-110 transition-transform duration-500"
//         />
//         <div className="absolute top-2 right-2">
//           <ActiveDot active={product.stock > 0} />
//         </div>
//       </div>

//       <div className="flex flex-col gap-1 px-2 pt-1">
//         <span className="font-bold truncate" title={product.name}>{product.name}</span>

//         <div className="flex items-center gap-2">
//           {product.offerPrice ? (
//             <>
//               <span className="font-semibold text-lg">
//                 &#8377; {product.offerPrice}
//               </span>
//               <span className="text-[var(--color-secondary)] opacity-70 text-sm line-through">
//                 &#8377; {product.price}
//               </span>
//             </>
//           ) : (
//             <span className="font-semibold text-lg">&#8377; {product.price}</span>
//           )}
//         </div>

//         <div className="flex justify-between items-center mt-1 text-sm">
//           <div className="flex gap-1 items-center">
//             <span className="font-semibold">4.2</span>
//             <Star className="size-[14px] text-[var(--color-secondary)] fill-current" />
//           </div>

//           <div className="flex gap-1 items-center select-none">
//             <Heart
//               className={"fill-red-500 text-red-500 size-[16px] cursor-pointer drop-shadow-sm"}
//             />
//             <span className="font-medium">{product.favoritedCount}</span>
//           </div>
//         </div>
//       </div>

//       <div className="px-2 pb-2 pt-1 mt-auto">
//         <ItemActions
//           title={product.stock > 0 ? "Mark out of stock" : "Mark in stock"}
//           text={product.stock > 0 ? "Mark out of stock" : "Mark in stock"}
//           inStock={product.stock > 0 ? true : false}
//           coverImage={product.cover || nullImage}
//           name={product.name}
//           editForm={<UpdateProduct product={product} />}
//           onClick={handleStockChange}
//           Delete={() => {
//             remove(product.id);
//           }}
//         />
//       </div>
//     </div>
//   );
// });

// export default ProductItem;
import { forwardRef } from "react";
import ActiveDot from "../ui/ActiveDot";
import ItemActions from "./ItemActions";
import { Heart, Star } from "lucide-react";
import UpdateProduct from "./UpdateProduct";
import { nullImage } from "@/constants/ImageExport";
import type { ProductItemProps } from "./types/ProductFormData";
import { useShopProductActions } from "@/hooks/useShopProductActions";

const ProductItem = forwardRef<
  HTMLDivElement,
  { product: ProductItemProps; shopPublicId?: string }
>(({ product, shopPublicId = "" }, ref) => {
  const { moveInStock, moveOutOfStock, remove } = useShopProductActions();

  const handleStockChange = () => {
    if (product.stock > 0) {
      moveOutOfStock({
        shopId: shopPublicId,
        productId: product.id,
      });
    } else {
      moveInStock({
        shopId: shopPublicId,
        productId: product.id,
        stock: 1,
      });
    }
  };

  return (
    <div
      ref={ref}
      className={`
        flex flex-col bg-white text-gray-900 
        gap-2 w-full rounded-[16px] shadow-sm 
        hover:shadow-xl hover:-translate-y-1 
        transition-all duration-300 group overflow-hidden
      `}
    >
      {/* Image container – full width, fixed height, zoom on hover */}
      <div className="relative w-full h-[140px] md:h-[160px] rounded-t-[16px] overflow-hidden shrink-0">
        <img
          src={product.cover ? product.cover : nullImage}
          alt={product.name}
          className={`
            w-full h-full object-cover select-none 
            group-hover:scale-110 transition-transform duration-500
          `}
        />
        <div className="absolute top-3 right-3">
          <ActiveDot active={product.stock > 0} />
        </div>
      </div>

      {/* Content area */}
      <div className="flex flex-col gap-1.5 px-3 pt-2">
        {/* Product name */}
        <span
          className="font-bold text-base md:text-lg truncate"
          title={product.name}
        >
          {product.name}
        </span>

        {/* Pricing */}
        <div className="flex items-center gap-2.5">
          {product.offerPrice ? (
            <>
              <span className="font-bold text-lg md:text-xl text-gray-900">
                ₹{product.offerPrice}
              </span>
              <span className="text-gray-500 text-sm md:text-base line-through">
                ₹{product.price}
              </span>
            </>
          ) : (
            <span className="font-bold text-lg md:text-xl">
              ₹{product.price}
            </span>
          )}
        </div>

        {/* Rating + Favorites */}
        <div className="flex justify-between items-center text-sm mt-1">
          <div className="flex items-center gap-1.5">
            <span className="font-semibold">4.2</span>
            <Star
              className="size-4 text-amber-400"
              fill="currentColor"
            />
            {/* Optional: <span className="text-gray-500">(1K+)</span> */}
          </div>

          <div className="flex items-center gap-1.5 select-none">
            <Heart
              className="size-[18px] text-red-500 fill-red-500 cursor-pointer drop-shadow-sm"
            />
            <span className="font-medium text-gray-700">
              {product.favoritedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Actions – pushed to bottom */}
      <div className="px-3 pb-3 pt-2 mt-auto">
        <ItemActions
          title={product.stock > 0 ? "Mark out of stock" : "Mark in stock"}
          text={product.stock > 0 ? "Mark out of stock" : "Mark in stock"}
          inStock={product.stock > 0}
          coverImage={product.cover || nullImage}
          name={product.name}
          editForm={<UpdateProduct product={product} />}
          onClick={handleStockChange}
          Delete={() => remove(product.id)}
        />
      </div>
    </div>
  );
});

export default ProductItem;