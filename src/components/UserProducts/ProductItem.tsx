import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { course_img } from "@/constants/ImageExport";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavorites, removeFavorites } from "@/services/public/public_api";
import { Button } from "../ui/button";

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
      className="flex flex-col relative bg-[#F4F4F5] p-3 gap-3 w-full rounded-2xl cursor-pointer group hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
      onClick={() => Navigate(`/products/${productId}/${shopId}`)}
    >
      <div className="relative overflow-hidden rounded-xl">
        <img
          src={images === null ? course_img : images}
          alt="image"
          className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
        />

        {isFavorited !== null && (
          <div
            className="flex rounded-full items-center justify-center bg-[rgba(255,255,255,0.7)] absolute right-2 top-2 p-1.5 cursor-pointer z-10"
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite();
            }}
          >
            <Heart
              className={`${favorites ? "text-red-500 fill-red-500" : "text-black"
                } w-4 h-4`}
            />
          </div>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <span className="font-semibold text-base truncate">{productName}</span>
        <div className="flex gap-2 items-center text-sm">
          <span className="font-bold">₹ {offerPrice ? offerPrice : actualPrice}</span>
          {offerPrice && (
            <s className="text-gray-400">
              {String(actualPrice || 999)}
            </s>
          )}
        </div>
      </div>

      <Button className="w-full mt-auto">
        View
      </Button>
    </div>
  );
};

export default ProductItem;
