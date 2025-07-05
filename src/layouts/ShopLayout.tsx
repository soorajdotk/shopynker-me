import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { Outlet } from "react-router-dom";

const ShopLayout = () => {
  return (
    <div >
      <Outlet />
      <MobileNavbar />
    </div>
  );
};

export default ShopLayout;
