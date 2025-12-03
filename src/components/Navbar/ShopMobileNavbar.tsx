import { Link, useLocation } from "react-router-dom";
import { Gift, Home, Package, UsersRound } from "lucide-react";
import SheetWrapper from "../ui/SheetWrapper";
import AddButton from "../Shop/AddButton";
import AddProduct from "../Product/AddNewProduct";
import AddUser from "../Add User/AddUser";
import AssignCoin from "../Coin/AssignCoin";

const ShopMobileNavbar = () => {
  const location = useLocation();

  return (
    <div>
      {location.pathname === "/shop/products" && (
        <SheetWrapper
          side="bottom"
          title="Add New Product"
          description="Fill in the details to add a new product"
          trigger={<AddButton text="Add Product" />}
          children={<AddProduct />}
        />
      )}
      {location.pathname === "/shop/customers" && (
        <SheetWrapper
          title="Add New User"
          side="bottom"
          trigger={<AddButton text="Add User" />}
          children={<AddUser />}
        />
      )}

      {location.pathname === "/shop/offers" && (
        <SheetWrapper
          side="bottom"
          title="Assign Coins to Customers"
          trigger={<AddButton text="Assign Coins" />}
          children={<AssignCoin />}
        />
      )}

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

        <Link to="/shop/offers" className={`p-2 hover:bg-[#ebe1e1] rounded-full ${location.pathname === "/shop/offers" && "text-[var(--color-text-secondary)]"}`}>
          <Gift />
        </Link>
      </div>
    </div>
  );
};

export default ShopMobileNavbar;
