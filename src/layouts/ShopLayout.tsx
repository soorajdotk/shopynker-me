import { Outlet } from "react-router-dom";
import LoadingPage from "@/pages/Error/LoadingPage";
import ProtectedRoute from "@/components/Routes/ProtectedRoutes";
import ShopMobileNavbar from "@/components/Navbar/ShopMobileNavbar";
import ShopDesktopSidebar from "@/components/Navbar/ShopDesktopSidebar";

const ShopLayout = () => {
  return (
    <ProtectedRoute
      allowedRoles={["shop"]}
      redirectTo="/login"
      whenUnauthorized="/403"
      loadingFallback={<LoadingPage />}
    >
      <div className="flex h-screen overflow-hidden bg-gray-50 bg-opacity-50">
        <ShopDesktopSidebar />
        <div className="flex-1 overflow-y-auto w-full relative">
          <Outlet />
        </div>
      </div>
      <ShopMobileNavbar />
    </ProtectedRoute>
  );
};

export default ShopLayout;
