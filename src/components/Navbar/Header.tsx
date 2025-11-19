import { Bell, Menu } from "lucide-react";
import type { PropsWithChildren } from "react";
import { BiCurrentLocation } from "react-icons/bi";
import AppLogo from "../../assets/icons/logo.svg";
import { GiTwoCoins } from "react-icons/gi";
import { IoIosArrowDown } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Drawer from "@/components/Drawer/Drawer"; // ✅ import Drawer
import { useQuery } from "@tanstack/react-query";
import { usersCoins } from "@/services/public/public_api";

type HeaderProps = PropsWithChildren<{}>;

const Header: React.FC<HeaderProps> = (props) => {
  const navigate = useNavigate();
  // const [drawerOpen, setDrawerOpen] = useState(false); // ✅ drawer state

  // ✅ Fetch Coin Data
  const {
    data: coinData,
    isLoading: isLoadingcoinData,
    error: errorcoinData,
    isError: isErrorCoinData
  } = useQuery({
    queryKey: ["user-coin-data-home"],
    queryFn: usersCoins,
  });

  if (isLoadingcoinData) return <p>Loading..</p>;
  if (isErrorCoinData) return <p>Error: {errorcoinData.message}</p>;

  return (
    <>
      {/* ✅ Drawer component */}
      {/* <Drawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={[
          { label: "Profile" },
          { label: "Orders" },
          { label: "Settings" },
          { label: "Logout", danger: true },
        ]}
      /> */}

      <header className="flex flex-col gap-5 p-5 max-md:p-4 max-sm:p-5 sticky top-0 bg-[var(--color-primary)] z-20 text-[var(--color-text-primary)]">
        <div className="flex justify-between">
          <img src={AppLogo} alt="App Logo" />

          <div className="flex gap-5 h-fit items-center">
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

            {/* ✅ Menu opens drawer */}
            {/* <Menu
              className="cursor-pointer"
              onClick={() => setDrawerOpen(true)}
            /> */}
          </div>
        </div>

        <div>
          <span className="flex items-center gap-3 cursor-pointer">
            <BiCurrentLocation />
            Mahe, kannur, 123456
            <IoIosArrowDown />
          </span>
        </div>

        <div>{props.children}</div>
      </header>
    </>
  );
};

export default Header;
