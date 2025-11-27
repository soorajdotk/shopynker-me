import { ShoppingBasket, Home, Package, ScanFace, UsersRound } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const MobileNavbar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="max-md:flex hidden bg-white z-20 py-1 justify-around items-center w-full fixed bottom-0 text-[#33333394]">
      
      <Link
        to="/"
        className={`p-2 hover:bg-[#ebe1e1] rounded-full ${
          location.pathname === "/" ? "text-[var(--color-text-secondary)]" : ""
        }`}
      >
        <div className="flex flex-col justify-center items-center">
          <Home />
          <span>Home</span>
        </div>
      </Link>

      {/* <Link
        to="/search"
        className={`p-2 hover:bg-[#ebe1e1] rounded-full ${
          location.pathname === "/search" ? "text-[var(--color-text-secondary)]" : ""
        }`}
      >
        <div className="flex flex-col justify-center items-center">
          <Search />
          <span>Search</span>
        </div>
      </Link> */}

      <Link
        to="/products"
        className={`p-2 hover:bg-[#ebe1e1] rounded-full ${
          location.pathname === "/products" ? "text-[var(--color-text-secondary)]" : ""
        }`}
      >
        <div className="flex flex-col justify-center items-center">
          <ShoppingBasket />
          <span>Products</span>
        </div>
      </Link>

      <Link
        to="/shops"
        className={`p-2 hover:bg-[#ebe1e1] rounded-full ${
          location.pathname === "/shops" ? "text-[var(--color-text-secondary)]" : ""
        }`}
      >
        <div className="flex flex-col justify-center items-center">
          <Package />
          <span>Shops</span>
        </div>
      </Link>

      <Link
        to="/profile"
        className={`p-2 hover:bg-[#ebe1e1] rounded-full ${
          location.pathname === "/profile" ? "text-[var(--color-text-secondary)]" : ""
        }`}
      >
        <div className="flex flex-col justify-center items-center">
          <UsersRound />
          <span>Profile</span>
        </div>
      </Link>

      {/* Scan Button */}
      {location.pathname === '/' && 
        <div className="text-white flex gap-2 px-8 py-3 rounded-3xl bg-[var(--color-primary)] absolute -top-13 hover:cursor-pointer" onClick={()=> navigate('/scanner')}>
          <ScanFace className="w-5" />
          <span>Scan</span>
        </div>
      }
    </div>
  );
};

export default MobileNavbar;
