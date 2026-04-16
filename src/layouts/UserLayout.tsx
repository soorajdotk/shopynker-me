import { Outlet } from "react-router-dom";
import LoadingPage from "@/pages/Error/LoadingPage";
import ProtectedRoute from "@/components/Routes/ProtectedRoutes";
import Footer from "@/components/Footer/Footer";

const UserLayout = () => {
  return (
    <ProtectedRoute
      allowedRoles={["user", "admin", "shop"]}
      redirectTo="/login"
      loadingFallback={<LoadingPage />}
    >
      <div className="flex flex-col min-h-screen">
        <div className="flex-grow">
          <Outlet />
        </div>
        <Footer />
      </div>
    </ProtectedRoute>
  );
};

export default UserLayout;
