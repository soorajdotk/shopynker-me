import { accountSettings, profileExtra } from "@/constants/profileExtra";

import { Link } from "react-router-dom";
import { career_img, gudie_img } from "@/constants/ImageExport";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { useAuth } from "@/context/AuthContext";
import { LogOut } from "lucide-react";

const UserProfile = () => {
  const productData = [
    {
      id: 1,
      name: "Mobile",
      image: career_img,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 50,
    },
    {
      id: 2,
      name: "Laptop",
      image: career_img,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 40,
    },
    {
      id: 3,
      name: "Tablet",
      image: career_img,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 60,
    },
    {
      id: 4,
      name: "Watch",
      image: career_img,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 90,
    },
  ];

  const { user, logout } = useAuth();

  if (!user) {
    return (
      <section className="flex flex-col items-center justify-center h-full">
        <Link
          to="/login"
          className="bg-blue-600 px-5 py-3 rounded-2xl text-white font-bold"
        >
          Login
        </Link>
        <MobileNavbar />
      </section>
    );
  }

  return (
    <>
      <section
        style={{ scrollbarWidth: "none" }}
        className="px-5 pt-5 overflow-scroll flex flex-col gap-5 w-full pb-20"
      >
        <div className="flex items-center gap-2 bg-[#F9F9F9] rounded-md p-5">
          <img src={gudie_img} alt="" className="rounded-full size-10" />
          <div className="flex flex-col font-medium">
            <span>{user?.username || "Guest"}</span>
            <span className="text-[#7C7C7C] text-sm">
              {user?.email || "guest@example.com"}
            </span>
          </div>
        </div>

        <div className="grid max-sm:grid-cols-2 gap-2">
          {profileExtra.map((item) => (
            <Link
              to={item.to}
              state={{ from: "/profile" }}
              className="flex items-center gap-2 bg-[#F9F9F9] rounded-lg p-5 cursor-pointer"
            >
              <item.icon className="size-4" />
              <span className="text-sm text-nowrap">{item.name}</span>
            </Link>
          ))}
        </div>

        <div className="flex flex-col gap-2 w-full">
          <h2 className="font-semibold text-xl pt-5">
            Recently Viewed Products
          </h2>
          <div
            className="flex gap-2 overflow-x-scroll cursor-pointer"
            style={{ scrollbarWidth: "none" }}
          >
            {productData.map((product) => (
              <div className="flex flex-col gap-2 w-50 rounded-2xl p-3 shrink-0 bg-[#f4f4f4] justify-around">
                <img
                  src={product.image}
                  alt={`${product.name} image`}
                  className="w-full h-30 rounded-2xl"
                />
                <h4 className="font-medium text-md">{product.name}</h4>
                <h4 className="flex gap-3 text-[var(--color-text-secondary)] text-sm">
                  <span className="font-semibold">₹ {product.ActualPrice}</span>{" "}
                  <s className="text-[#707070]">{product.DiscountPrice}</s>
                </h4>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#F9F9F9] rounded-md p-3">
          <h4 className="pb-5 text-lg font-semibold">Account Settings</h4>

          <div className="flex flex-col gap-5">
            {accountSettings.map((item) => (
              <Link
                to={item.to}
                className="flex items-center gap-2 w-fit cursor-pointer"
              >
                <item.icon className="size-4" />
                <span className="text-sm text-nowrap">{item.name}</span>
              </Link>
            ))}

            <div
              onClick={() => {
                logout();
              }}
              className="flex items-center gap-2 w-fit cursor-pointer"
            >
              <LogOut className="size-4" />
              <span className="text-sm text-nowrap">Logout</span>
            </div>
          </div>
        </div>
      </section>

      <MobileNavbar />
    </>
  );
};

export default UserProfile;
