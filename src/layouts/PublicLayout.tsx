import Header from "@/components/Navbar/Header";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <Outlet />
      <MobileNavbar />
    </div>
  );
};

export default PublicLayout;
