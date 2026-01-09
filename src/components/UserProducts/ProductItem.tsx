import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { course_img } from "@/constants/ImageExport";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavorites, removeFavorites } from "@/services/public/public_api";

interface ProductItemProps {
  productId: number;
  productName: string;
  offerPrice: string | null;
  actualPrice: string;
  images: string | null;
  shopId: string;
  isFavorited: boolean;
}

const ProductItem = ({
  productName,
  offerPrice,
  actualPrice,
  images,
  productId,
  shopId,
  isFavorited,
}: ProductItemProps) => {
  const [favorites, setFavorites] = useState<boolean>(false);
  const Navigate = useNavigate();
  const queryClient = useQueryClient();

  const { user } = useAuth();
  console.log(user, "user");

  // ✅ Update favorites when prop changes (important for refetch updates)
  useEffect(() => {
    setFavorites(isFavorited);
  }, [isFavorited]);

  // Add to favorites
  const addFavoriteMutation = useMutation({
    mutationFn: ({
      shopId,
      productId,
    }: {
      shopId: string;
      productId: number;
    }) => addFavorites(shopId, productId),
    onSuccess: () => {
      setFavorites(true);
      queryClient.invalidateQueries({ queryKey: ["nearby-shop-product"] });
    },
  });

  // Remove from favorites
  const removeFavoriteMutation = useMutation({
    mutationFn: ({
      shopId,
      productId,
    }: {
      shopId: string;
      productId: number;
    }) => removeFavorites(shopId, productId),

    onSuccess: () => {
      setFavorites(false);
      queryClient.invalidateQueries({ queryKey: ["nearby-shop-product"] });
    },
  });

  const toggleFavorite = () => {
    if (favorites) {
      removeFavoriteMutation.mutate({ shopId, productId });
    } else {
      addFavoriteMutation.mutate({ shopId, productId });
    }
  };

  return (
    <div
      className="flex flex-col relative bg-[#F4F4F5] p-3 gap-2 w-full rounded-xl hover:cursor-pointer"
      onClick={() => Navigate(`/products/${productId}/${shopId}`)}
    >
      <div>
        <img
          src={images === null ? course_img : images}
          alt="image"
          className="rounded-lg w-full aspect-video object-cover"
        />

        {isFavorited === null ? (
          ""
        ) : (
          <div
            className="flex rounded-full items-center justify-center bg-[rgba(197,197,197,0.5)] absolute right-5 top-5 p-2 hover:cursor-pointer"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite();
            }}
          >
            <Heart
              className={`${
                favorites ? "text-pink-600 fill-pink-600" : "text-balck"
              } size-5`}
            />
          </div>
        )}
      </div>
      <span className="truncate font text-sm md:text-lg">{productName}</span>
      <div className="flex flex-wrap gap-3">
        <span className="font-semibold text-nowrap text-sm md:text-lg">
          &#8377; {offerPrice === null ? `${actualPrice}` : <s>{actualPrice}</s>}
        </span>
        <span className="text-[#00000080] ml-2 text-nowrap text-sm md:text-lg">
          {offerPrice}
        </span>
      </div>
    </div>
  );
};

export default ProductItem;
