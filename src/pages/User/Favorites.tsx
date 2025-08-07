import ProductList from "@/components/UserProducts/ProductList";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Favorites = () => {

  const Navigate = useNavigate();
  return (
    <section className="px-5 pt-5 overflow-hidden flex flex-col gap-5 w-full">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={ ()=> Navigate('/profile') } className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />
        <h2 className="text-xl font-semibold">Favorites</h2>
      </div>

      <ProductList name="Product"/>
    </section>
  );
};

export default Favorites;
