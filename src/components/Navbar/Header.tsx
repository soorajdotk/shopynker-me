import { Bell } from "lucide-react";
import AppLogo from "../../assets/icons/logo.svg";
import { GiTwoCoins } from "react-icons/gi";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { usersCoins } from "@/services/public/public_api";
import SelectLocation from "@/components/Location/SelectLocation";
import { useGlobalLocation } from "@/hooks/useGlobalLocation";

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

  // 🌍 Global location store
  const {
    isOpen,
    setIsOpen,
    customLocation,
    setCustomLocation,
    locationQuery,
    setLocationQuery,
  } = useGlobalLocation();

  // Fetch coins
  const {
    data: coinData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["user-coin-data-home"],
    queryFn: usersCoins,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <>
      {/* -------------------------- */}
      {/* DESKTOP HEADER (md and up) */}
      {/* -------------------------- */}

      <header className="hidden md:flex flex-col gap-5 p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)]">
        <div className="flex w-full gap-5">
          <div className="flex w-full gap-5 items-center">
            <img src={AppLogo} alt="App Logo" className="cursor-pointer" />

            {/* LOCATION (clickable) */}
            <SelectLocation
              isOpen={isOpen}
              setIsOpen={setIsOpen}
              query={locationQuery}
              setQuery={setLocationQuery}
              onLocationSelect={(coords) => {
                if (coords.isCurrent) setCustomLocation(null);
                else setCustomLocation({ lat: coords.lat, lng: coords.lng });
              }}
            />

            {/* Navigation */}
            <div className="flex py-1 gap-3 justify-center items-center w-full text-[#c7c7c7]">
              <Link
                to="/"
                className={`p-2 hover:bg-[#707070] rounded-full ${
                  router.pathname === "/" ? "text-white" : ""
                }`}
              >
                <span>Home</span>
              </Link>

              <Link
                to="/products"
                className={`p-2 hover:bg-[#707070] rounded-full ${
                  router.pathname === "/products" ? "text-white" : ""
                }`}
              >
                <span>Products</span>
              </Link>

              <Link
                to="/shops"
                className={`p-2 hover:bg-[#707070] rounded-full ${
                  router.pathname === "/shops" ? "text-white" : ""
                }`}
              >
                <span>Shops</span>
              </Link>

              <Link
                to="/profile"
                className={`p-2 hover:bg-[#707070] rounded-full ${
                  router.pathname === "/profile" ? "text-white" : ""
                }`}
              >
                <span>Profile</span>
              </Link>
            </div>
          </div>

          {/* Coin / Notifications */}
          {router.pathname === "/" && (
            <div className="flex gap-5 items-center">
              <span
                className="flex gap-1 items-center cursor-pointer"
                onClick={() => navigate("/user/coins")}
              >
                <GiTwoCoins className="text-[var(--color-coin)]" />
                {coinData}
              </span>

              <Bell
                className="cursor-pointer"
                onClick={() => navigate("/notificaton")}
              />
            </div>
          )}
        </div>

        {children}
      </header>

      {/* ------------------------ */}
      {/* MOBILE HEADER (below md) */}
      {/* ------------------------ */}

      <header
        className={`${
          requireHeaderInMobile ? "flex md:hidden" : "hidden"
        } flex-col gap-3 p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)]`}
      >
        {/* Logo + Icons */}
        <div className="flex justify-between items-center">
          <img src={AppLogo} alt="App Logo" />

          <div className="flex gap-5 items-center">
            <span
              className="flex gap-1 items-center cursor-pointer"
              onClick={() => navigate("/user/coins")}
            >
              <GiTwoCoins className="text-[var(--color-coin)]" />
              {coinData}
            </span>

            <Bell
              className="cursor-pointer"
              onClick={() => navigate("/notificaton")}
            />
          </div>
        </div>

        {/* LOCATION (clickable) */}
        <SelectLocation
          isOpen={isOpen}
          setIsOpen={setIsOpen}
          query={locationQuery}
          setQuery={setLocationQuery}
          onLocationSelect={(coords) => {
            if (coords.isCurrent) {
              setCustomLocation(null); // switch to GPS
            } else {
              setCustomLocation({ lat: coords.lat, lng: coords.lng });
            }
          }}
        />

        {children}
      </header>
    </>
  );
};

export default Header;
