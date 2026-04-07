import { Outlet } from "react-router-dom";
import LoadingPage from "@/pages/Error/LoadingPage";
import ProtectedRoute from "@/components/Routes/ProtectedRoutes";
import ShopMobileNavbar from "@/components/Navbar/ShopMobileNavbar";
import ShopDesktopSidebar from "@/components/Navbar/ShopDesktopSidebar";

import { useAuth } from "@/context/AuthContext";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { layouts, fonts } from "@/constants/themeConfig";


const ShopLayoutInner = () => {
  const { theme } = useTheme();
  return (
    <div className={`flex h-screen overflow-hidden ${layouts[theme.layout as keyof typeof layouts] || layouts.modern} ${fonts[theme.font as keyof typeof fonts] || fonts.poppins}`}>
      <ShopDesktopSidebar />
      <div className="flex-1 flex flex-col overflow-y-auto w-full relative">
        <div className="flex-grow">
          <Outlet />
        </div>
       
      </div>
    </div>
  );
};

const ShopLayout = () => {
  const { user } = useAuth();

  return (
    <ProtectedRoute
      allowedRoles={["shop"]}
      redirectTo="/login"
      whenUnauthorized="/403"
      loadingFallback={<LoadingPage />}
    >
      <ThemeProvider shopId={user?.publicId ?? undefined}>
        <ShopLayoutInner />
        <ShopMobileNavbar />
      </ThemeProvider>
    </ProtectedRoute>
  );
};

export default ShopLayout;
