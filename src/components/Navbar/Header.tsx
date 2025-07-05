import { Bell, Menu, ScanFace } from "lucide-react";

const Header = () => {
  return (
    <header className="flex justify-between h-14 items-center px-10 max-md:px-4 max-sm:px-3 sticky top-0 bg-[#fff] z-50">
      {/* <img src={logo} alt="Shopynker logo" /> */}
      <h1>Shpynker</h1>
      <div className="flex gap-2 text-[#000] py-1 px-3 rounded-md bg-[#F4F4F5]">
        <ScanFace className="w-5" />
        <span>Scan</span>
      </div>
      <div>129</div>
      <Bell />
      <Menu />
    </header>
  );
};

export default Header;
