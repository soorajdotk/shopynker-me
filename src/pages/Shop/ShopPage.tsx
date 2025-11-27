import {
  GalaryImage1,
  GalaryImage2,
  GalaryImage3,
  gudie_img,
  nullImage,
} from "@/constants/ImageExport";
import {
  followShop,
  getShopBanner,
  getShopProductData,
  getShopProfile,
  unFollowShop,
} from "@/services/public/public_api";
import { Plus, Timer } from "lucide-react";
import { toast } from "react-toastify";
import { FaFacebook } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { useParams } from "react-router-dom";
import { IoLogoWhatsapp } from "react-icons/io";
import { VscGlobe } from "react-icons/vsc";
import { IoLocationSharp } from "react-icons/io5";
import { Biohazard } from "lucide-react";
import { IoIosArrowForward } from "react-icons/io";
import { useEffect, useRef, useState } from "react";
import { PiInstagramLogoFill } from "react-icons/pi";
import SheetWrapper from "@/components/ui/SheetWrapper";
import ItemList from "@/components/UserProducts/ItemList";
import { useMutation, useQuery } from "@tanstack/react-query";
import ImageSlider from "../../components/Image Slider/ImageSlider";
import ReviewItemCard from "@/components/Items Cards/ReviewItemCard";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import ImageSliderSkeleton from "@/components/Skeleton/ImageSliderSkeleton";
import StoreWhatsupFacebookSkeleton from "@/components/Skeleton/StoreWhatsupFacebookSkeleton";
import ShopOpenAndCloseSkeleton from "@/components/Skeleton/ShopOpenAndCloseSkeleton";
import ShopFollowersSkeleton from "@/components/Skeleton/ShopFollowersSkeleton";
import ShopHeaderSkeleton from "@/components/Skeleton/ShopHeaderSkeleton";

type timingsType = {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isClosedToday: boolean;
};

function ShopPage() {
  const [tabItemSelected, setTabItemSelected] = useState<string>("Products");
  const { shopId } = useParams();
  const recentRef = useRef<HTMLDivElement | null>(null);
  // const [drawerOpen, setDrawerOpen] = useState(false); // 👈 Drawer state
  const [currentStatus, setCurrentStatus] = useState("Closed");
  const [todaysTimings, setTodaysTimings] = useState<timingsType | null>(null);

  // Queries
  const {
    data: shopBanner,
    isLoading: isLoadingBanner,
    isError: isErrorBanner,
    error: errorBanner,
  } = useQuery({
    queryKey: ["shop-banner", shopId],
    queryFn: () => getShopBanner(shopId!),
  });

  const {
    data: shopProduct,
    isLoading: isLoadingShopProduct,
    isError: isErrorShopProduct,
    error: errorShopProduct,
  } = useQuery({
    queryKey: ["shop-product-data", shopId],
    queryFn: () => getShopProductData(shopId!),
  });

  const {
    data: shopProfile,
    isLoading: isLoadingShopProfile,
    isError: isErrorShopProfile,
    error: errorShopProfile,
  } = useQuery({
    queryKey: ["shop-profile", shopId],
    queryFn: () => getShopProfile(shopId!),
  });

  useEffect(() => {
    if (shopProfile) {
      setFollow(shopProfile.isFollowing);
    }
  }, [shopProfile]);

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();
    return () => scrollHandler.detach();
  }, []);

  // Follow/Unfollow
  const [isFollow, setFollow] = useState<boolean>(false);

  const followMutation = useMutation({
    mutationFn: (shopId: string) => followShop(shopId),
    onSuccess: (data: { message: string }) => {
      setFollow(true);
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const unFollowMutation = useMutation({
    mutationFn: (shopId: string) => unFollowShop(shopId),
    onSuccess: (data: { message: string }) => {
      setFollow(false);
      toast.success(data.message);
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  const handleFollowUnFollow = () => {
    if (isFollow) {
      unFollowMutation.mutate(shopId!);
    } else {
      followMutation.mutate(shopId!);
    }
  };

  const categories = [
    shopProfile?.whatapp && {
      name: "Phone",
      icon: <FaPhoneAlt size={20} />,
      link: shopProfile?.whatapp,
    },
    shopProfile?.whatapp && {
      name: "Whatsapp",
      icon: <IoLogoWhatsapp size={25} />,
      link: shopProfile?.whatapp,
    },
    shopProfile?.website && {
      name: "Website",
      icon: <VscGlobe size={25} />,
      link: shopProfile?.website,
    },
    shopProfile?.instagram && {
      name: "Instagram",
      icon: <PiInstagramLogoFill size={25} />,
      link: shopProfile?.instagram,
    },
    shopProfile?.facebook && {
      name: "Facebook",
      icon: <FaFacebook size={25} />,
      link: shopProfile?.facebook,
    },
  ].filter(Boolean);

  const handleClick = (link: string) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  // Timing logic (Fixed)
  useEffect(() => {
    if (!shopProfile?.timings) return;

    const today = new Date();
    const dayIndex = today.getDay(); // 0 = Sunday, 6 = Saturday
    const todays: timingsType = shopProfile.timings[dayIndex];

    setTodaysTimings(todays);

    if (!todays || todays.isClosedToday) {
      setCurrentStatus("Closed");
      return;
    }

    const [openHour, openMinute] = todays.openTime.split(":").map(Number);
    const [closeHour, closeMinute] = todays.closeTime.split(":").map(Number);
    const now = today.getHours() * 60 + today.getMinutes();
    const open = openHour * 60 + openMinute;
    const close = closeHour * 60 + closeMinute;

    if (now >= open && now <= close) {
      setCurrentStatus("Opened");
    } else {
      setCurrentStatus("Closed");
    }
  }, [shopProfile]);

  // Loading & Error handling
  // if (isLoadingBanner) return <p>Loading...</p>;
  if (isErrorBanner) return <p>Error:{errorBanner.message}</p>;
  // if (isLoadingShopProduct) return <p>Loading...</p>;
  if (isErrorShopProduct) return <p>Error:{errorShopProduct.message}</p>;
  // if (isLoadingShopProfile) return <p>Loading...</p>;
  if (isErrorShopProfile) return <p>Error:{errorShopProfile.message}</p>;

  return (
    <>
      <div className="h-screen relative md:hidden">
        {/* Drawer Overlay */}
        {/* <div
        className={`fixed inset-0 bg-black/40 z-30 transition-opacity duration-300 ${
          drawerOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setDrawerOpen(false)}
      ></div> */}

        {/* Drawer Panel */}
        {/* <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-40 transform transition-transform duration-300 ${
          drawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold text-lg">Menu</h3>
          <X className="cursor-pointer" onClick={() => setDrawerOpen(false)} />
        </div>
        <div className="p-4 flex flex-col gap-4">
          <button className="text-left">Profile</button>
          <button className="text-left">Orders</button>
          <button className="text-left">Settings</button>
          <button className="text-left text-red-500">Logout</button>
        </div>
      </div> */}

        {/* Main Page */}
        {isLoadingShopProfile ? (
          <ShopHeaderSkeleton />
        ) : (
          <header className="flex flex-col gap-3 p-5 sticky top-0 bg-white z-20">
            <div className="flex justify-between w-full">
              <div className="flex items-center min-w-0 gap-3">
                {shopProfile?.profileImage === null ? (
                  <div className="flex justify-center items-center text-[var(--color-text-primary)] shrink-0 rounded-full w-13 h-13 bg-blue-800">
                    <Biohazard />
                  </div>
                ) : (
                  <img
                    src={shopProfile?.profileImage}
                    className="shrink-0 rounded-full w-13 h-13"
                  />
                )}

                <div className="font-semibold text-xl truncate">
                  {shopProfile?.name}
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                {isFollow === null ? (
                  ""
                ) : (
                  <button
                    onClick={handleFollowUnFollow}
                    className="bg-[#3064E8] flex gap-2 text-white px-4 py-2 rounded-full h-fit text-sm"
                  >
                    {isFollow ? (
                      "Following"
                    ) : (
                      <span className="flex gap-1">
                        <Plus className="size-5" /> Follow
                      </span>
                    )}
                  </button>
                )}
                {/* 
              <Menu
                className="cursor-pointer"
                onClick={() => setDrawerOpen(true)} // 👈 open drawer
              /> */}
              </div>
            </div>
          </header>
        )}

        {/* ImageSlider */}
        <div className="px-5 mt-5 h-full">
          {isLoadingBanner ? (
            <ImageSliderSkeleton />
          ) : (
            <ImageSlider
              rounded={true}
              slides={shopBanner}
              datatype="BannerData[]"
              autoPlayInterval={3000}
            />
          )}

          {isLoadingShopProfile ? (
            <ShopFollowersSkeleton />
          ) : (
            <div className="flex items-center space-x-2 mt-5 mb-4">
              <div className="flex -space-x-3">
                <img
                  src="https://i.pravatar.cc/40?img=1"
                  className="w-6 h-6 rounded-full border-2 border-white"
                />
                <img
                  src="https://i.pravatar.cc/40?img=2"
                  className="w-6 h-6 rounded-full border-2 border-white"
                />
                <img
                  src="https://i.pravatar.cc/40?img=3"
                  className="w-6 h-6 rounded-full border-2 border-white"
                />
                <img
                  src="https://i.pravatar.cc/40?img=4"
                  className="w-6 h-6 rounded-full border-2 border-white"
                />
                <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-sm bg-gradient-to-r from-pink-500 to-blue-500">
                  R
                </div>
              </div>
              <span className="text-sm text-gray-600">
                {" "}
                {shopProfile?.followerCount} followers
              </span>
            </div>
          )}

          {/* Status & Address */}
          <div className="flex items-center gap-2">
            {isLoadingShopProfile ? (
              <ShopOpenAndCloseSkeleton />
            ) : (
              <>
                {/* Open/Close Status */}
                <SheetWrapper
                  title="Shop Timings"
                  side="bottom"
                  trigger={
                    <div className="flex items-center justify-between px-3 py-1 border border-[rgba(1,1,1,0.3)] rounded-2xl truncate">
                      <span
                        className={`${
                          currentStatus === "Opened"
                            ? "text-green-500"
                            : "text-red-500"
                        } text-sm mr-2 whitespace-nowrap`}
                      >
                        {currentStatus}
                      </span>
                      {/* <span className="truncate text-sm">Closes at 11pm</span> */}
                      <IoIosArrowForward className="ml-2 shrink-0" />
                    </div>
                  }
                >
                  <div className="flex flex-col gap-3 p-3">
                    {todaysTimings ? (
                      <>
                        <p className="text-sm">
                          🕒 Opens: {todaysTimings.openTime} – Closes:{" "}
                          {todaysTimings.closeTime}
                        </p>
                        <p
                          className={`text-sm ${
                            currentStatus === "Opened"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          Currently {currentStatus}
                        </p>
                      </>
                    ) : (
                      <p>No timing info available</p>
                    )}
                  </div>
                </SheetWrapper>

                {/* Address */}
                <SheetWrapper
                  title="Shop Address"
                  side="bottom"
                  trigger={
                    <div className="flex items-center min-w-0 justify-between px-3 py-1 border border-[rgba(1,1,1,0.3)] rounded-2xl truncate">
                      <div className="flex items-center">
                        <IoLocationSharp className="mr-2 shrink-0" />
                        <span className="text-sm truncate mr-2">Address</span>
                      </div>
                      <IoIosArrowForward className="ml-2 shrink-0" />
                    </div>
                  }
                >
                  <div className="flex flex-col gap-3 p-3">
                    {shopProfile?.address ? (
                      <p className="text-sm">{shopProfile.address}</p>
                    ) : (
                      <p className="text-sm text-gray-500">
                        No address info available
                      </p>
                    )}
                  </div>
                </SheetWrapper>
              </>
            )}
          </div>

          {/* Categories */}
          <div
            ref={recentRef}
            className="flex overflow-x-scroll cursor-pointer mt-3"
            style={{ scrollbarWidth: "none" }}
          >
            {isLoadingShopProfile ? (
              <>
                <StoreWhatsupFacebookSkeleton />
                <StoreWhatsupFacebookSkeleton />
                <StoreWhatsupFacebookSkeleton />
                <StoreWhatsupFacebookSkeleton />
              </>
            ) : (
              <>
                {categories.map((item, index) => (
                  <div key={index} className="flex flex-col px-3 py-5">
                    <div className="flex flex-col items-center gap-3 text-[#4B4B4B]">
                      <div
                        className="bg-[#014075] rounded-full h-15 w-15 flex justify-center items-center text-white"
                        onClick={() => handleClick(item.link)}
                      >
                        {item.icon}
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Tabs */}
          <div
            className="flex overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080]"
            style={{ scrollbarWidth: "none" }}
          >
            {["Products", "TodaysSpecial", "Reviews", "Galley", "About"].map(
              (tab) => (
                <span
                  key={tab}
                  className={`${
                    tabItemSelected === tab ? "text-black" : ""
                  } p-3`}
                  onClick={() => setTabItemSelected(tab)}
                >
                  {tab}
                  <div
                    className={`${
                      tabItemSelected === tab
                        ? "h-1 bg-black rounded-2xl transition-all duration-400"
                        : ""
                    }`}
                  />
                </span>
              )
            )}
          </div>

          {/* Tab Content */}
          {tabItemSelected === "Products" && (
            <ItemList
              data={shopProduct}
              name="ShopProduct"
              isLoading={isLoadingShopProduct}
              EmptyMessage="No product available"
            />
          )}
          {tabItemSelected === "Todays Special" && (
            <div className="flex flex-col gap-3"></div>
          )}
          {tabItemSelected === "Reviews" && (
            <div className="flex flex-col gap-3 px-3">
              <span className="text-[#818181] text-sm">Reviews</span>
              {[...Array(5)].map((_, i) => (
                <ReviewItemCard
                  key={i}
                  name="Ankur kumar"
                  review="The product is good and durable"
                />
              ))}
            </div>
          )}
          {tabItemSelected === "Galley" && (
            <div className="grid grid-cols-2 gap-3 px-3">
              <img src={GalaryImage1} className="h-60 rounded-3xl w-full" />
              <img src={GalaryImage2} className="h-60 rounded-3xl w-full" />
              <img src={GalaryImage3} className="h-60 rounded-3xl w-full" />
            </div>
          )}
          {tabItemSelected === "About" && (
            <div className="flex flex-col gap-3 px-3 text-sm">
              <span>
                Simple Keralan joint started in 1961, popular for dishes
                including biryani & milk sarbath. Read More...
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Desktop Version */}
      <div className="h-screen flex-col p-5 gap-3 overflow-y-scroll hidden md:flex">
        <div className="flex shrink-0 h-60 w-full rounded-xl bg-cover bg-center bg-no-repeat items-end p-5 bg-[url('/frameCoin.png')]">
          <div className="flex w-full justify-between">
            <div className="flex items-center gap-3">
              <div className="h-20 w-20 bg-amber-200 rounded-2xl" />

              <div className="flex flex-col gap-3">
                {/* Shop Name */}
                <div className="font-semibold text-3xl truncate">
                  {shopProfile?.name}
                </div>

                {/* Followers Count */}
                <div className="flex items-center space-x-2">
                  <div className="flex -space-x-3">
                    <img
                      src="https://i.pravatar.cc/40?img=1"
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://i.pravatar.cc/40?img=2"
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://i.pravatar.cc/40?img=3"
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <img
                      src="https://i.pravatar.cc/40?img=4"
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <div className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-white font-bold text-sm bg-gradient-to-r from-pink-500 to-blue-500">
                      R
                    </div>
                  </div>
                  <span className="text-sm text-gray-600">
                    {" "}
                    {shopProfile?.followerCount} followers
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3">
              {isFollow === null ? (
                ""
              ) : (
                <button
                  onClick={handleFollowUnFollow}
                  className="bg-[#3064E8] flex gap-2 text-white px-4 py-2 rounded-full h-fit text-sm"
                >
                  {isFollow ? (
                    "Following"
                  ) : (
                    <span className="flex gap-1">
                      <Plus className="size-5" /> Follow
                    </span>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 flex flex-row gap-3">
          {/* Shop Info */}
          <div className="flex-1 flex flex-col bg-gray-100 p-5 h-fit rounded-2xl gap-5">
            <h1 className="font-semibold text-xl">Shop Info</h1>

            {categories.map((item, index) => (
              <div key={index} className="flex">
                <div
                  className="flex gap-3 text-[#4B4B4B] hover:cursor-pointer"
                  onClick={() => handleClick(item.link)}
                >
                  {item.icon} {item.link}
                </div>
              </div>
            ))}

            {/* Shop Address */}
            {shopProfile?.address && (
              <p className="text-sm">{shopProfile.address}</p>
            )}

            {/* Shop Timings */}
            {todaysTimings && (
              <div className="flex flex-col gap-3">
                <p className="flex gap-3 text-sm text-[#4B4B4B]">
                  <Timer size={25} /> Opens: {todaysTimings.openTime} – Closes:{" "}
                  {todaysTimings.closeTime}
                </p>
              </div>
            )}

            <p
              className={`text-sm ${
                currentStatus === "Opened" ? "text-green-600" : "text-red-600"
              }`}
            >
              Currently {currentStatus}
            </p>
          </div>

          <div className="flex-2 flex flex-col rounded-2xl gap-5">
            {/* Tabs */}
            <div
              className="flex overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080]"
              style={{ scrollbarWidth: "none" }}
            >
              {["Products", "TodaysSpecial", "Reviews", "Galley", "About"].map(
                (tab) => (
                  <span
                    key={tab}
                    className={`${
                      tabItemSelected === tab ? "text-black" : ""
                    } p-3`}
                    onClick={() => setTabItemSelected(tab)}
                  >
                    {tab}
                    <div
                      className={`${
                        tabItemSelected === tab
                          ? "h-1 bg-black rounded-2xl transition-all duration-400"
                          : ""
                      }`}
                    />
                  </span>
                )
              )}
            </div>

            {/* Tab Content */}
            {tabItemSelected === "Products" && (
              <ItemList
                data={shopProduct}
                name="ShopProduct"
                isLoading={isLoadingShopProduct}
                EmptyMessage="No product available"
              />
            )}
            {tabItemSelected === "Todays Special" && (
              <div className="flex flex-col gap-3"></div>
            )}
            {tabItemSelected === "Reviews" && (
              <div className="flex flex-col gap-3 px-3">
                <span className="text-[#818181] text-sm">Reviews</span>
                {[...Array(5)].map((_, i) => (
                  <ReviewItemCard
                    key={i}
                    name="Ankur kumar"
                    review="The product is good and durable"
                  />
                ))}
              </div>
            )}
            {tabItemSelected === "Galley" && (
              <div className="grid grid-cols-2 gap-3 px-3">
                <img src={GalaryImage1} className="h-60 rounded-3xl w-full" />
                <img src={GalaryImage2} className="h-60 rounded-3xl w-full" />
                <img src={GalaryImage3} className="h-60 rounded-3xl w-full" />
              </div>
            )}
            {tabItemSelected === "About" && (
              <div className="flex flex-col gap-3 px-3 text-sm">
                <span>
                  Simple Keralan joint started in 1961, popular for dishes
                  including biryani & milk sarbath. Read More...
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ShopPage;
