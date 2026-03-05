import { accountSettings, profileExtra } from "@/constants/profileExtra";

import { Link } from "react-router-dom";
import { career_img, gudie_img } from "@/constants/ImageExport";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { useAuth } from "@/context/AuthContext";
import { ChevronLeft, LogOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getUserData } from "@/services/public/public_api";
import ProfileHeaderSkeleton from "@/components/Skeleton/ProfileHeaderSkeleton";
import { useNavigate } from "react-router-dom";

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

  const {
    data: userData,
    isError,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["user_data"],
    queryFn: getUserData,
  });

  const { logout } = useAuth();

  console.log("profile", userData);

  if (isError) return <p>Error: {error.message}</p>;
  const navigate = useNavigate();

  return (
    <>
      <section className="flex flex-col gap-5 w-full h-fit px-5 pt-5 pb-20">


        {isLoading ? (
          <ProfileHeaderSkeleton />
        ) : (
          <div className="flex items-center gap-4 bg-[#F9F9F9] rounded-md p-5">
            <ChevronLeft
              size={28}
              className="cursor-pointer shrink-0"
              onClick={() => navigate(-1)}
            />
            <img
              src={userData?.profileImage || gudie_img}
              alt={
                userData?.username
                  ? `${userData.username}'s profile`
                  : "Guest profile"
              }
              className="w-[clamp(50px,10vw,100px)] h-[clamp(50px,10vw,100px)] rounded-full object-cover object-center"
            />

            <div className="flex flex-col font-medium">
              <span className="text-black text-[clamp(14px,2vw,28px)]">
                {userData?.username || "Guest"}
              </span>
              <span className="text-[#7C7C7C] text-[clamp(11px,1.5vw,25px)]">
                {userData?.email || "guest@example.com"}
              </span>
            </div>
          </div>
        )}


        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {profileExtra.map((item, index) => (
            <Link
              key={index}
              to={item.to}
              state={{ from: "/profile" }}
              className="flex items-center gap-2 bg-[#F9F9F9] rounded-lg p-5 cursor-pointer"
            >
              <item.icon className="size-[clamp(14px,2vw,25px)]" />
              <span className="text-[clamp(14px,2vw,20px)] text-nowrap">
                {item.name}
              </span>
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
            {productData.map((product, index) => (
              <div
                key={index}
                className="flex flex-col gap-2 w-50 rounded-2xl p-3 shrink-0 bg-[#f4f4f4] justify-around"
              >
                <img
                  src={product.image}
                  alt={`${product.name} image`}
                  // className="w-full h-30 rounded-t-2xl"
                  className="w-[calc(100%+1.5rem)] max-w-none h-30 -mt-3 -mx-3 rounded-t-2xl object-cover"
                />
                <h4 className="font-medium text-md">{product.name}</h4>
                <h4 className="flex gap-3 text-[var(--color-text-secondary)] text-sm">
                  <span className="font-semibold">₹ {product.DiscountPrice}</span>{" "}
                  <s className="text-[#707070]">{product.ActualPrice}</s>
                </h4>
              </div>
            ))}
          </div>
        </div>

        <div id="Accountsettings" className="bg-[#F9F9F9] rounded-md p-3">
          <h4 className="pb-5 text-lg font-semibold">Account Settings</h4>

          <div className="flex flex-col gap-5">
            {accountSettings.map((item, index) => (
              <Link
                key={index}
                to={item.to}
                className="flex items-center gap-2 w-fit cursor-pointer"
              >
                <item.icon className="size-[clamp(14px,2vw,25px)]" />
                <span className="text-[clamp(14px,2vw,20px)] text-nowrap">{item.name}</span>
              </Link>
            ))}

            <div
              onClick={() => {
                logout();
              }}
              className="flex items-center gap-2 w-fit cursor-pointer"
            >
              <LogOut className="size-[clamp(14px,2vw,25px)]" />
              <span className="text-[clamp(14px,2vw,20px)] text-nowrap">Logout</span>
            </div>
          </div>
        </div>
      </section>

      <MobileNavbar />
    </>
  );
};

export default UserProfile;
