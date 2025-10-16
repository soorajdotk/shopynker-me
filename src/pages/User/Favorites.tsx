import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import ItemList from "@/components/UserProducts/ItemList";
import apiClient from "@/lib/apiClient";
import { getUserFavorites } from "@/services/public/public_api";

type Shop = {
  name: string;
  username: string;
  publicId: string;
};

type Product = {
  id: number;
  name: string;
  images: string[];
  category: string;
  price: string;
  offerPrice?: string | null;
  stock: number;
  shop: Shop;
};

const Favorites = () => {
  const navigate = useNavigate();

  const {
    data: favorites = [],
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
    <section className="px-5 pt-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      {/* Header */}
      <div className="flex items-center py-5 justify-center w-full relative">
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
