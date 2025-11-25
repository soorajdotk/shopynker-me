import { Bell } from "lucide-react";
import { BiCurrentLocation } from "react-icons/bi";
import AppLogo from "../../assets/icons/logo.svg";
import { GiTwoCoins } from "react-icons/gi";
import { IoIosArrowDown } from "react-icons/io";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { usersCoins } from "@/services/public/public_api";
import type { PropsWithChildren } from "react";

type HeaderProps = PropsWithChildren;

const Header: React.FC<HeaderProps> = ({ children }) => {
  const navigate = useNavigate();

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

      <header className="hidden md:flex flex-col gap-3 p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)]">
        <div className="flex w-full gap-5">
          <div className="flex w-full gap-5 items-center">
            <img src={AppLogo} alt="App Logo" className="cursor-pointer" />

            <div className="flex items-center mr-5">
              <span className="flex items-center gap-2 cursor-pointer max-w-[15vw]">
                <BiCurrentLocation size={30} />
                <span className="truncate">Mahe, Kannur, 123456</span>
                <IoIosArrowDown size={30} />
              </span>
            </div>
            {children}
          </div>

          <div className="flex gap-5 items-center">
            <span
              className="flex gap-1 items-center cursor-pointer"
              onClick={() => navigate("/user/coins", { state: { from: "/" } })}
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

        <div className="flex py-1 gap-3 justify-center items-center w-full text-white">
          <Link
            to="/"
            className={`p-2 hover:bg-[#707070] rounded-full ${
              location.pathname === "/"
                ? "text-(var(--color-text-secondary))"
                : ""
            }`}
          >
            <div className="flex flex-col justify-center items-center">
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
            className={`p-2 hover:bg-[#707070] rounded-full ${
              location.pathname === "/products"
                ? "text-[var(--color-text-secondary)]"
                : ""
            }`}
          >
            <div className="flex flex-col justify-center items-center">
              <span>Products</span>
            </div>
          </Link>

          <Link
            to="/shops"
            className={`p-2 hover:bg-[#707070] rounded-full ${
              location.pathname === "/shops"
                ? "text-[var(--color-text-secondary)]"
                : ""
            }`}
          >
            <div className="flex flex-col justify-center items-center">
              <span>Shops</span>
            </div>
          </Link>

          <Link
            to="/profile"
            className={`p-2 hover:bg-[#707070] rounded-full ${
              location.pathname === "/profile"
                ? "text-[var(--color-text-secondary)]"
                : ""
            }`}
          >
            <div className="flex flex-col justify-center items-center">
              <span>Profile</span>
            </div>
          </Link>

          {/* Scan Button */}
          {location.pathname === "/" && (
            <div
              className="text-white flex gap-2 px-8 py-3 rounded-3xl bg-[var(--color-primary)] absolute -top-13"
              onClick={() => navigate("/scanner")}
            >
              <span>Scan</span>
            </div>
          )}
        </div>
      </header>

      {/* ------------------------ */}
      {/* MOBILE HEADER (below md) */}
      {/* ------------------------ */}

      <header className="flex md:hidden flex-col gap-3 p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)]">
        {/* Top Row (Logo + Icons) */}
        <div className="flex justify-between items-center">
          <img src={AppLogo} alt="App Logo" />

          <div className="flex gap-5 items-center">
            <span
              className="flex gap-1 items-center cursor-pointer"
              onClick={() => navigate("/user/coins", { state: { from: "/" } })}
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

        {/* Location */}
        <div className="flex items-center">
          <span className="flex items-center gap-2 cursor-pointer">
            <BiCurrentLocation />
            Mahe, Kannur, 123456
            <IoIosArrowDown />
          </span>
        </div>

        {children}
      </header>
    </>
  );
};

export default Header;
