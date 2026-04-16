import { Bell } from "lucide-react";
import AppLogo from "../../assets/icons/logo.svg";
import { GiTwoCoins } from "react-icons/gi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";

import { usersCoins } from "@/services/public/public_api";
import SelectLocation from "@/components/Location/SelectLocation";
import { useAuth } from "@/context/AuthContext";
import CoinSkeleton from "../Skeleton/CoinSkeleton";

type HeaderProps = {
  children?: React.ReactNode;
  requireHeaderInMobile?: boolean;
};

const Header: React.FC<HeaderProps> = ({
  children,
  requireHeaderInMobile = true,
}) => {
  const navigate = useNavigate();
  const router = useLocation();
  const { user } = useAuth();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fetch coins
  const {
    data: coinData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["user-coin-data-home"],
    queryFn: usersCoins,
    enabled: !!user,
  });

  if (isError) return <p>Error: {error.message}</p>;

  return (
    <>
      {/* -------------------------- */}
      {/* DESKTOP HEADER (md and up) */}
      {/* -------------------------- */}

      <header className={`hidden md:flex flex-col p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)] transition-all duration-300 ${isScrolled ? 'gap-3 py-3' : 'gap-5'}`}>
        <div className="flex w-full max-w-7xl mx-auto gap-5">
          <div className="flex w-full gap-5 items-center">
            <img src={AppLogo} alt="App Logo" className={`cursor-pointer transition-all duration-300 ${isScrolled ? 'h-8' : ''}`} />

            {/* LOCATION (clickable) */}
            <div className={`transition-all duration-300 overflow-hidden ${isScrolled ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100'}`}>
              <SelectLocation />
            </div>

            {/* Navigation */}
            <div className={`flex py-1 gap-3 justify-center items-center w-full text-[#c7c7c7] transition-all duration-300 overflow-hidden ${isScrolled ? 'w-0 opacity-0 hidden' : 'w-full opacity-100'}`}>
              <Link
                to="/"
                className={`p-2 hover:bg-[#1A3E1D] transition-colors rounded-full ${router.pathname === "/" ? "text-[var(--color-secondary)] font-medium" : ""
                  }`}
              >
                <span>Home</span>
              </Link>

              <Link
                to="/products"
                className={`p-2 hover:bg-[#1A3E1D] transition-colors rounded-full ${router.pathname === "/products" ? "text-[var(--color-secondary)] font-medium" : ""
                  }`}
              >
                <span>Products</span>
              </Link>

              <Link
                to="/shops"
                className={`p-2 hover:bg-[#1A3E1D] transition-colors rounded-full ${router.pathname === "/shops" ? "text-[var(--color-secondary)] font-medium" : ""
                  }`}
              >
                <span>Shops</span>
              </Link>

              <Link
                to="/profile"
                className={`p-2 hover:bg-[#1A3E1D] transition-colors rounded-full ${router.pathname === "/profile" ? "text-[var(--color-secondary)] font-medium" : ""
                  }`}
              >
                <span>Profile</span>
              </Link>
            </div>
          </div>

          {/* Coin / Notifications */}
          {router.pathname === "/" && user && (
            <div className="flex gap-5 items-center">
              {isLoading ? (
                <CoinSkeleton />
              ) : (
                <span
                  className="flex gap-1 items-center cursor-pointer bg-white/10 px-3 py-1.5 rounded-full"
                  onClick={() => navigate("/user/coins")}
                >
                  <GiTwoCoins className="text-[var(--color-coin)]" />
                  <span className="text-sm font-medium">{coinData}</span>
                </span>
              )}

              {!isScrolled && (
                <Bell
                  className="cursor-pointer"
                  onClick={() => navigate("/notification")}
                />
              )}
            </div>
          )}
        </div>

        {children}
      </header>

      {/* ------------------------ */}
      {/* MOBILE HEADER (below md) */}
      {/* ------------------------ */}

      <header
        className={`${requireHeaderInMobile ? "flex md:hidden" : "hidden"
          } flex-col sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)] transition-all duration-300 ${isScrolled ? 'gap-2 p-3' : 'gap-3 p-5'}`}
      >
        {/* Logo + Icons */}
        <div className="flex justify-between items-center">
          <img src={AppLogo} alt="App Logo" className={`transition-all duration-300 ${isScrolled ? 'h-7' : ''}`} />
          {/* Coin / Notifications */}
          {router.pathname === "/" && user && (
            <div className="flex gap-5 items-center">
              {isLoading ? (
                <CoinSkeleton />
              ) : (
                <span
                  className="flex gap-1 items-center cursor-pointer bg-white/10 px-3 py-1.5 rounded-full"
                  onClick={() => navigate("/user/coins")}
                >
                  <GiTwoCoins className="text-[var(--color-coin)]" />
                  <span className="text-sm font-medium">{coinData}</span>
                </span>
              )}

              {!isScrolled && (
                <Bell
                  className="cursor-pointer"
                  onClick={() => navigate("/notification")}
                />
              )}
            </div>
          )}
        </div>

        {/* LOCATION (clickable) */}
        {!isScrolled && (
          <div className="transition-all duration-300">
            <SelectLocation />
          </div>
        )}

        {children}
      </header>
    </>
  );
};

export default Header;
