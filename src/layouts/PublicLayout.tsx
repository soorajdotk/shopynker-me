import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Footer from "@/components/Footer/Footer";

const PublicLayout = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (user?.role) {
      // Stay on the page if viewing a store or product
      const isPublicPath =
        pathname.startsWith("/store/") || pathname.startsWith("/products/");

      if (!isPublicPath) {
        if (user.role === "admin") {
          navigate("/admin");
        } else if (user.role === "shop") {
          navigate("/shop");
        }
      }
    }
  }, [user, navigate, pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <div className="flex-grow">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default PublicLayout;
