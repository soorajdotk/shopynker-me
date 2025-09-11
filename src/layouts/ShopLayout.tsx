import { Outlet } from "react-router-dom";
import LoadingPage from "@/pages/Error/LoadingPage";
import ProtectedRoute from "@/components/Routes/ProtectedRoutes";
import ShopMobileNavbar from "@/components/Navbar/ShopMobileNavbar";

const ShopLayout = () => {
  return (
    <ProtectedRoute
      allowedRoles={["shop"]}
      redirectTo="/login"
      whenUnauthorized="/403"
      loadingFallback={<LoadingPage />}
    >
      <Outlet />
      <ShopMobileNavbar />
    </ProtectedRoute>
  );
};

export default ShopLayout;
