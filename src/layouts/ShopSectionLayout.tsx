import { Outlet } from "react-router-dom";
import AdminShopSide from "@/components/Navbar/AdminShopSide";

const ShopSectionLayout = ({}) => {
  return (
    <div className="bg-[#F9FAFB] flex w-full">
      <AdminShopSide />
      <Outlet />
    </div>
  );
};

export default ShopSectionLayout;
