import { Gift, Home, Package, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const MobileNavbar = () => {
  return (
    <div className="max-md:flex hidden bg-[#fff] z-50 py-1 justify-around items-center w-full fixed bottom-0 ">
      <Link to="/" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <Home />
      </Link>

      <Link to="/products" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <Package />
      </Link>

      <Link to="/profile" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <UsersRound />
      </Link>

      <Link to="/rewards" className="p-2 hover:bg-[#ebe1e1] rounded-full">
        <Gift />
      </Link>
    </div>
  );
};

export default MobileNavbar;
