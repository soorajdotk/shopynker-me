import ItemList from "@/components/UserProducts/ItemList";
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

      <ItemList data={[
        {
            "id": 3,
            "name": "ShopProductShopTest",
            "images": [],
            "category": "Textile",
            "price": "123.00",
            "offerPrice": null,
            "stock": 1,
            "shop": {
                "name": "Dummy Shop3",
                "username": "dummyshop3",
                "publicId": "8ffb6648-7530-4c19-b726-ad4076d34991"
            }
        },
        {
            "id": 4,
            "name": "ShopProductShopTest2",
            "images": [],
            "category": "Textile",
            "price": "123.00",
            "offerPrice": null,
            "stock": 1,
            "shop": {
                "name": "Dummy Shop3",
                "username": "dummyshop3",
                "publicId": "8ffb6648-7530-4c19-b726-ad4076d34991"
            }
        }
    ]}
     name="Product"/>
    </section>
  );
};

export default Favorites;
