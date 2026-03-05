import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ItemList from "@/components/UserProducts/ItemList";
import { getUserFavorites } from "@/services/public/public_api";


type Product = {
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

const Favorites = () => {
  const navigate = useNavigate();

  const {
    data: favorites,
    isLoading,
    isError,
    error,
  } = useQuery<Product[]>({
    queryKey: ["user-favorites"],
    queryFn: getUserFavorites,
  });

  if (isError)
    return (
      <section className="flex items-center justify-center h-screen text-red-500">
        <p>Error: {error.message}</p>
      </section>
    );

  return (
    <section className="px-5 pt-5 overflow-y-auto flex flex-col gap-5 w-full h-screen pb-20">
      {/* Header */}
      <div className="flex items-center py-5 justify-center w-full relative shrink-0">
        <ChevronLeft
          onClick={() => navigate("/profile")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9] cursor-pointer hover:bg-[#ececec]"
        />
        <h2 className="text-xl font-semibold">Favorites</h2>
      </div>

      <ItemList
        data={favorites}
        name="Product"
        isLoading={isLoading}
        EmptyMessage="No Favorites Found"
      />
    </section>
  );
};

export default Favorites;
