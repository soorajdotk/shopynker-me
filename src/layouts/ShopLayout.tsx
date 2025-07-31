import { Outlet } from "react-router-dom";
import ShopMobileNavbar from "@/components/Navbar/ShopMobileNavbar";

const ShopLayout = () => {
  return (
    <div>
      <Outlet />
      <ShopMobileNavbar />
    </div>
  );
};

export default ShopLayout;
