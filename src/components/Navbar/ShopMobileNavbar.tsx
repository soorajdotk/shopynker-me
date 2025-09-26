import { Link } from "react-router-dom";
import { Gift, Home, Package, UsersRound } from "lucide-react";

const ShopMobileNavbar = () => {
  return (
    <div className="max-md:flex hidden bg-[#fff] z-50 py-1 justify-around items-center w-full fixed bottom-0 ">
      <Link to="/shop" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <Home />
      </Link>

      <Link to="/shop/products" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <Package />
      </Link>

      <Link
        to="/shop/customers"
        className="p-2 hover:bg-[#ebe1e1] rounded-full"
      >
        <UsersRound />
      </Link>

      <Link to="/shop/offers" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <Gift />
      </Link>
    </div>
  );
};

export default ShopMobileNavbar;
