import { useState } from "react";
import { Heart } from "lucide-react";
import apiClient from "@/lib/apiClient";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { course_img } from "@/constants/ImageExport";

interface ProductItemProps {
  productId: number;
  productName: string;
  offerPrice: number | null;
  actualPrice: number;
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
  const [favorites, setFavorites] = useState<boolean>(isFavorited);
  const Navigate = useNavigate();

  // Add to favorites
  const addFavoriteMutation = useMutation({
    mutationFn: async () => {
      const res = await apiClient.patch(
        `/shops/${shopId}/products/${productId}/favorite`
      );
      return res.data.data;
    },
    onSuccess: () => {
      setFavorites(true);
    },
  });

  // Remove from favorites
  const removeFavoriteMutation = useMutation({
    mutationFn: async () => {
      const res = await apiClient.delete(
        `/shops/${shopId}/products/${productId}/favorite`
      );
      return res.data.data;
    },
    onSuccess: () => {
      setFavorites(false);
    },
  });

  const toggleFavorite = () => {
    if (favorites) {
      removeFavoriteMutation.mutate();
    } else {
      addFavoriteMutation.mutate();
    }
  };

  return (
    <div
      className="flex flex-col relative bg-[#F4F4F5] p-3 gap-2 w-full rounded-xl"
      onClick={() => Navigate(`/products/${productId}/${shopId}`)}
    >
      <div>
        <img
          src={images === null ? course_img : images}
          alt="image"
          className="rounded-lg w-full max-sm:h-32 max-md:h-40"
        />
        <div
          className="flex rounded-full items-center justify-center bg-[rgba(197,197,197,0.5)] absolute right-5 top-5 p-2"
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
      </div>
      <span className="truncate">{productName}</span>
      <div>
        <span className="font-semibold">&#8377; {actualPrice}</span>
        <span className="text-[#00000080] ml-2 line-through">
          {offerPrice === null ? "" : <s>{offerPrice}</s>}
        </span>
      </div>
    </div>
  );
};

export default ProductItem;
