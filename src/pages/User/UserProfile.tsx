import { accountSettings, profileExtra } from "@/constants/profileExtra";
import { Link, useNavigate } from "react-router-dom";
import { iphone, gudie_img } from "@/constants/ImageExport";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { useAuth } from "@/context/AuthContext";
import { Menu, ShoppingBag, LogOut } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getUserData } from "@/services/public/public_api";
import ProfileHeaderSkeleton from "@/components/Skeleton/ProfileHeaderSkeleton";
import SheetWrapper from "@/components/ui/SheetWrapper";
import { Edit2 } from "lucide-react";
import { getUserFavorites } from "@/services/public/public_api";

const getSubtext = (name: string, favCount?: number) => {
  switch (name) {
    case 'Favorites': return `${favCount ?? 0} Items Saved`;
    case 'Coins': return '1,240 Available';
    case 'Help Center': return '24/7 Concierge';
    case 'Following': return '123 Creators';
    default: return '';
  }
};

const UserProfile = () => {
  const { data: favoritesData } = useQuery({
    queryKey: ["favorites"],
    queryFn: getUserFavorites,
  });
  const productData = [
    {
      id: 1,
      name: "Mobile",
      image: iphone,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 50,
    },
    {
      id: 2,
      name: "Laptop",
      image: iphone,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 40,
    },
    {
      id: 3,
      name: "Tablet",
      image: iphone,
      ActualPrice: "999",
      DiscountPrice: 599,
      Discount: 60,
    },
    {
      id: 4,
      name: "Watch",
      image: iphone,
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
  const navigate = useNavigate();

  console.log("profile", userData);

  if (isError) return <p>Error: {error.message}</p>;

     
  return (
    <div className="w-full bg-white relative pb-20 overflow-hidden">
      {/* Header Section */}
      <div className="flex items-center justify-between w-full px-5 py-4 pb-2 sticky top-0 bg-white z-10 relative">
              <SheetWrapper
                    title="Account Settings"
                    trigger={
                            <div onClick={(e) => e.stopPropagation()}>
                                  <Menu size={28} className="cursor-pointer text-gray-800" />
                            </div>
                              }
                    side="left"
                    className="w-[85vw] sm:w-[400px]" >
          <div className="flex flex-col gap-4 mt-8">
            <div className="flex flex-col gap-2">
              {accountSettings.map((item, index) => (
                <Link
                  key={index}
                  to={item.to}
                  className="flex items-center gap-4 w-full cursor-pointer hover:bg-gray-100 p-3 rounded-lg transition-colors"
                >
                  <item.icon className="size-6 text-gray-700" />
                  <span className="text-[17px] text-gray-900 font-medium">{item.name}</span>
                </Link>
              ))}
            </div>

            <div className="w-full h-px bg-gray-200 my-2"></div>

            <div
              onClick={() => logout()}
              className="flex items-center gap-4 w-full cursor-pointer hover:bg-red-50 p-3 rounded-lg transition-colors text-red-600"
            >
              <LogOut className="size-6" />
              <span className="text-[17px] font-medium">Logout</span>
            </div>
          </div>
        </SheetWrapper>

        <h1 onClick={(e) => e.stopPropagation()}className="text-[18px] font-bold tracking-widest text-[#2f3d36]">SHOPYNKER</h1>

        <ShoppingBag size={28} className="cursor-pointer text-gray-800" />
      </div>

      <section className="flex flex-col gap-8 w-full h-fit px-5 pt-2">
        {/* Profile Info */}
        {isLoading ? (
          <ProfileHeaderSkeleton />
        ) : (
          <div className="flex flex-col items-center gap-4 py-2">
            <div className="relative">
              <img
                src={userData?.profileImage || gudie_img}
                alt={userData?.username ? `${userData.username}'s profile` : "Guest profile"}
                className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] rounded-full object-cover object-center border shadow-sm"
              />
              <div onClick={() => navigate("/user/edit-profile")} className="absolute bottom-[-5px] right-[-5px] bg-[#1a2f26] text-white p-2.5 rounded-full cursor-pointer shadow-md hover:bg-[#0d1a14] transition-colors border-[3px] border-white">
                  <Edit2 className="w-4 h-4 text-blue-600" />
              </div>
            </div>

            <div className="flex flex-col items-center mt-2">
              <h2 className="text-[24px] font-semibold text-gray-900 tracking-tight leading-tight">
                {userData?.username || "Guest"}
              </h2>
              <span className="text-[14px] text-gray-500 font-medium mt-1">
                {userData?.email || "guest@example.com"}
              </span>
            </div>

            
          </div>
        )}

        {/* 2x2 Grid Section */}
        <div className="grid grid-cols-2 gap-3.5">
          {profileExtra.map((item, index) => (
            <Link
              key={index}
              to={item.to}
              state={{ from: "/profile" }}
              className="flex flex-col gap-6 bg-[#F8F9FA] rounded-[24px] p-5 cursor-pointer hover:bg-[#f0f2f5] transition-colors h-[150px]"
            >
              <div className="p-3 bg-white w-fit rounded-[14px] shadow-[0_2px_8px_rgba(0,0,0,0.04)]">
                <item.icon className="size-[24px] text-gray-800" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col gap-1.5 mt-auto">
                <span className="text-[17px] font-bold text-gray-900 leading-none tracking-tight">
                  {item.name}
                </span>
                 <span className="text-[13px] text-gray-500 font-medium tracking-tight">
        {getSubtext(item.name, favoritesData?.length)}
      </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Recently Viewed */}
        <div className="flex flex-col gap-4 w-full pt-2">
          <div className="flex justify-between items-end px-1 pb-1">
            <h2 className="font-bold text-[20px] text-gray-900 tracking-tight leading-none">
              Recently Viewed
            </h2>
            <span className="text-[12px] font-bold text-[#b45c3e] cursor-pointer hover:underline uppercase tracking-wide">
              VIEW ALL
            </span>
          </div>
          
          <div
            className="flex gap-4 overflow-x-scroll cursor-pointer snap-x snap-mandatory pt-2"
            style={{ scrollbarWidth: "none" }}
          >
            {productData.map((product, index) => (
              <div
                key={index}
                className="flex flex-col gap-3 w-[170px] sm:w-[220px] shrink-0 snap-center pb-2"
              >
                <div className="w-full aspect-[4/5] overflow-hidden rounded-[24px] bg-[#f2f0eb]">
                  <img
                    src={product.image}
                    alt={`${product.name} image`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1.5 px-1 mt-1">
                  <h4 className="font-bold text-[16px] text-gray-900 truncate leading-tight">{product.name}</h4>
                  <h4 className="flex gap-2 text-[14px]">
                    <span className="font-bold text-[#b45c3e]">₹{product.DiscountPrice}</span>{" "}
                    <s className="text-gray-400 font-medium">₹{product.ActualPrice}</s>
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MobileNavbar />
    </div>
  );
};

export default UserProfile;
