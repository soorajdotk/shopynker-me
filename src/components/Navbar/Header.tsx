import { Bell, Menu } from "lucide-react";
import type { PropsWithChildren } from "react";
import { BiCurrentLocation } from "react-icons/bi";
import AppLogo from '../../assets/icons/logo.svg';
import { GiTwoCoins } from "react-icons/gi";
import { IoIosArrowDown } from "react-icons/io";

type HeaderProps = PropsWithChildren<{}>;

const Header: React.FC<HeaderProps> = (props) => {
  return (
    <header className="flex flex-col gap-5 p-5 max-md:p-4 max-sm:p-5 sticky top-0 bg-[var(--color-primary)] z-50 text-[var(--color-text-primary)]">
      <div className="flex justify-between">
        <img src={AppLogo} alt="App Logo"/>

        <div className="flex gap-5 h-fit">
          <span className="flex gap-1 items-center"><GiTwoCoins className="text-[var(--color-coin)]"/>129</span>
          <Bell />
          <Menu />
        </div>
      </div>
      
      <div>
        <span className="flex items-center gap-3"><BiCurrentLocation />  Mahe, kannur, 123456 <IoIosArrowDown/></span>
      </div>

      <div>
        {props.children}
      </div>
      
    </header>
  );
};

export default Header;
