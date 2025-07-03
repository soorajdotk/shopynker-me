import { Outlet } from "react-router-dom";

const ShopLayout = () => {
  return (
    <div className="p-10 max-md:p-4 max-sm:p-2 overflow-hidden flex flex-col gap-5 w-full bg-[#F9FAFB]">
      <Outlet />
    </div>
  );
};

export default ShopLayout;
