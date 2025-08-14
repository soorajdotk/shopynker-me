import AdminNavbar from "@/components/Navbar/AdminNavbar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Outlet } from "react-router-dom";

const AdminLayout = () => {
  return (
    <div>
      <SidebarProvider>
        <AdminNavbar />
        <Outlet />
      </SidebarProvider>
    </div>
  );
};

export default AdminLayout;
