import { Outlet } from "react-router-dom";
import LoadingPage from "@/pages/Error/LoadingPage";
import AdminNavbar from "@/components/Navbar/AdminNavbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import ProtectedRoute from "@/components/Routes/ProtectedRoutes";

const AdminLayout = () => {
  return (
    <ProtectedRoute
      allowedRoles={["admin"]}
      redirectTo="/login"
      whenUnauthorized="/403"
      loadingFallback={<LoadingPage />}
    >
      <SidebarProvider>
        <AdminNavbar />
        <Outlet />
      </SidebarProvider>
    </ProtectedRoute>
  );
};

export default AdminLayout;
