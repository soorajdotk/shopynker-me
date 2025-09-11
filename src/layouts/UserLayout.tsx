import { Outlet } from "react-router-dom";
import LoadingPage from "@/pages/Error/LoadingPage";
import ProtectedRoute from "@/components/Routes/ProtectedRoutes";

const UserLayout = () => {
  return (
    <ProtectedRoute
      allowedRoles={["user", "admin", "shop"]}
      redirectTo="/login"
      loadingFallback={<LoadingPage />}
    >
      <Outlet />
    </ProtectedRoute>
  );
};

export default UserLayout;
