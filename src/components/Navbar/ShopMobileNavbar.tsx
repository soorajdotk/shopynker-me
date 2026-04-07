import { Link, useLocation } from "react-router-dom";
import { Gift, Home, Package, UsersRound, CreditCard, Sparkles } from "lucide-react";


const ShopMobileNavbar = () => {
  const location = useLocation();

  return (
    <div>

      <div className="max-md:flex hidden bg-[#ffffff] z-50 py-1 justify-around items-center w-full fixed bottom-0 text-[#33333394]">
        <Link to="/shop" className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop" && "text-[var(--color-text-secondary)]"}`}>
          <Home />
        </Link>

        <Link
          to="/shop/products"
          className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop/products" && "text-[var(--color-text-secondary)]"}`}
        >
          <Package />
        </Link>

        <Link
          to="/shop/customers"
          className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop/customers" && "text-[var(--color-text-secondary)]"}`}
        >
          <UsersRound />
        </Link>
        <Link
          to="/shop/todays-special"
          className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop/todays-special" && "text-[var(--color-text-secondary)]"}`}
        >
          <Sparkles />
        </Link>

        <Link to="/shop/offers" className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop/offers" && "text-[var(--color-text-secondary)]"}`}>
          <Gift />
        </Link>

        <Link to="/shop/my-subscriptions" className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop/my-subscriptions" && "text-[var(--color-text-secondary)]"}`}>
          <CreditCard />
        </Link>
      </div>
    </div>
  );
};

export default ShopMobileNavbar;
