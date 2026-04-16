import { Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { course_img1 } from "@/constants/ImageExport";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addFavorites, removeFavorites } from "@/services/public/public_api";
import { Button } from "../ui/button";
import { useTheme } from "@/context/ThemeContext";
import { fonts, cardStyles } from "@/constants/themeConfig";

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
  const { theme } = useTheme();

  const { user } = useAuth();
  console.log(user, "user");

  // ✅ Handle image parsing robustly
  const getImageUrl = (imgStr: string | null) => {
    if (!imgStr || imgStr.trim() === "null" || imgStr.trim() === "") return course_img1;
    try {
      const parsed = JSON.parse(imgStr);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed[0] || course_img1;
      return typeof parsed === 'string' ? parsed : course_img1;
    } catch {
      if (imgStr.includes(',')) return imgStr.split(',')[0].trim() || course_img1;
      return imgStr;
    }
  };

  const [imgSrc, setImgSrc] = useState(() => getImageUrl(images));

  // ✅ Update favorites when prop changes (important for refetch updates)
  useEffect(() => {
    setFavorites(isFavorited);
  }, [isFavorited]);

  useEffect(() => {
    setImgSrc(getImageUrl(images));
  }, [images]);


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
      className={`flex relative bg-[#F4F4F5] p-3 gap-3 w-full h-full cursor-pointer group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${cardStyles[theme.cardStyle as keyof typeof cardStyles] || cardStyles.rounded} ${fonts[theme.font as keyof typeof fonts] || fonts.poppins} ${theme.layout === 'minimal' ? 'flex-row items-center h-36' : 'flex-col'}`}
      onClick={() => Navigate(`/products/${productId}/${shopId}`)}
    >
      <div className={`relative overflow-hidden rounded-xl shrink-0 ${theme.layout === 'minimal' ? 'w-28 h-28' : 'w-full aspect-square'}`}>
        <img
          src={imgSrc}
          onError={() => setImgSrc(course_img1)}
          alt={productName || "Product image"}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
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

      <div className={`flex flex-col gap-1 w-full ${theme.layout === 'minimal' ? 'justify-between h-full py-1' : 'flex-1'}`}>
        <span 
          title={productName}
          className={`font-semibold line-clamp-2 ${theme.layout === 'minimal' ? 'text-lg truncate' : 'text-base'}`}
        >
          {productName}
        </span>
        <div className={`flex flex-wrap gap-2 items-center text-sm ${theme.layout === 'minimal' ? '' : 'mt-auto'}`}>
          <span className="font-bold">₹ {offerPrice ? offerPrice : actualPrice}</span>
          {offerPrice && (
            <s className="text-gray-400">
              {String(actualPrice || 999)}
            </s>
          )}
        </div>
        <Button className="w-full mt-2">
          View
        </Button>
      </div>
    </div>
  );
};

export default ProductItem;
