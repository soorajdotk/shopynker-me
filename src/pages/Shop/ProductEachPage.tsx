import { Biohazard, Menu, Plus, Star, Timer } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import ImageSlider from "../../components/Image Slider/ImageSlider";
import { handleHorizontalScroll } from "@/utils/handleHorizonatalScroll";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery } from "@tanstack/react-query";
import {
  followShop,
  getEachProductData,
  getShopProfile,
  unFollowShop,
} from "@/services/public/public_api";
import ReviewItemCard from "@/components/Items Cards/ReviewItemCard";
import Drawer from "@/components/Drawer/Drawer"; // ✅ import Drawer
import ProductProfileSkeleton from "@/components/Skeleton/ProductProfileSkeleton";
import ImageSliderSkeleton from "@/components/Skeleton/ImageSliderSkeleton";
import Header from "@/components/Navbar/Header";
import SearchText from "@/components/Search/SearchText";
import { toast } from "react-toastify";

type timingsType = {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isClosedToday: boolean;
};


function ProductEachPage() {
  const recentRef = useRef<HTMLDivElement | null>(null);
  const [query, setQuery] = useState<string>("");
  const [todaysTimings, setTodaysTimings] = useState<timingsType | null>(null);
  const [currentStatus, setCurrentStatus] = useState("Closed");
  const { productId, shopId } = useParams<{
    shopId: string;
    productId: string;
  }>();

  const [tabItemSelected, setTabItemSelected] = useState<string>("All");
  const [activeTab, setActiveTab] = useState("description");
  const [drawerOpen, setDrawerOpen] = useState(false); // ✅ Drawer state
  const [activeIMG, setActiveIMG] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const scrollHandler = handleHorizontalScroll(recentRef);
    scrollHandler.attach();
    return () => scrollHandler.detach();
  }, []);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["each-product-data", shopId, productId],
    queryFn: () => getEachProductData(shopId!, Number(productId)),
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

  if (isError) return <p>Error: {error.message}</p>;

  return (
    <>
      <div className="bg-white flex flex-col md:hidden">
        {/* ✅ Drawer */}
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          items={[
            { label: "Profile" },
            { label: "Orders" },
            { label: "Settings" },
            { label: "Logout", danger: true },
          ]}
        />

        {/* Header */}
        <header className="flex flex-col gap-5 w-full p-5 absolute top-0 z-20">
          <div className="flex justify-between items-center">
            <div className="flex justify-center items-center gap-3 bg-white p-2 rounded-3xl">
              <div className="flex justify-center items-center text-white rounded-full w-10 h-10 bg-blue-800">
                <Biohazard />
              </div>
              <div className="font-semibold text-xl">{data?.name}</div>
            </div>

            {/* ✅ Menu opens drawer */}
            <div
              className="flex items-center justify-center rounded-full bg-white h-10 w-10 cursor-pointer"
              onClick={() => setDrawerOpen(true)}
            >
              <Menu />
            </div>
          </div>
        </header>

        {/* Slider */}
        <div>
          {isLoading ? (
            <ImageSliderSkeleton rounded={false} height="h-90" />
          ) : (
            <ImageSlider
              slides={data?.images}
              height="h-90"
              dotBGColor="#D2E830"
              autoPlayInterval={3000}
              datatype="String[]"
            />
          )}
        </div>

        {/* Tabs */}
        <div
          className="flex bg-white my-5 px-1 overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080] sticky top-0 z-10"
          style={{ scrollbarWidth: "none" }}
        >
          {["All", "Description", "Reviews"].map((tab) => (
            <a
              key={tab}
              href={`#${tab}`}
              className={`p-3 ${tabItemSelected === tab ? "text-black" : ""}`}
              onClick={() => setTabItemSelected(tab)}
            >
              {tab}
              <div
                className={`${
                  tabItemSelected === tab
                    ? "h-1 bg-black rounded-2xl transition-all duration-400"
                    : ""
                }`}
              ></div>
            </a>
          ))}
        </div>

        {/* Content */}
        <div className="px-5 pb-5">
          {isLoading ? (
            <ProductProfileSkeleton />
          ) : (
            <div id="All" className="flex flex-col scroll-mt-[50px]">
              <span className="font-semibold text-xl">{data.name}</span>
              <span
                id="Description"
                className="text-[13px] text-[#818181] scroll-mt-[50px]"
              >
                {data.description}
              </span>

              <div className="flex gap-2 mt-3 items-center">
                <span className="font-semibold text-[17px]">${data.price}</span>
                {data.offerPrice && (
                  <span className="font-semibold text-[15px] text-[#818181]">
                    <s>${data.offerPrice}</s>
                  </span>
                )}
              </div>
            </div>
          )}

          <div
            id="Reviews"
            className="flex flex-col gap-3 mt-5 scroll-mt-[60px]"
          >
            <span className="text-[#818181] text-sm">Reviews</span>
            {[...Array(10)].map((_, i) => (
              <ReviewItemCard
                key={i}
                name="Ankur kumar"
                review="The product is good and durable"
              />
            ))}
          </div>
        </div>
      </div>

      <div>
        <Header requireHeaderInMobile={false}></Header>

        <div className="bg-white flex-row h-screen hidden p-10 gap-5 md:flex">
          {/* Product Img */}
          <div className="flex flex-col gap-3 flex-1">
            {/* Main Image */}
            <img
              src={data?.images?.[activeIMG]}
              alt={data?.name}
              className="rounded-lg object-cover h-80 w-full"
            />

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-4 gap-3 flex-1">
              {data?.images?.slice(0, 4).map((img: string, i: number) => (
                <img
                  key={i}
                  src={img || "/placeholder.png"}
                  alt={`${data?.name} preview ${i + 1}`}
                  onClick={() => setActiveIMG(i)}
                  className={`${
                    activeIMG === i ? "border-2 border-green-400" : ""
                  } rounded-lg object-cover w-full h-24 cursor-pointer hover:opacity-80 transition`}
                />
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex-1">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {data?.name}
            </h1>
            <div className="text-4xl font-bold text-gray-900 mb-2">
              ${data?.price}
            </div>
            <div
              className={`${
                data?.stock > 0 ? "text-green-600 " : "text-red-600 "
              } font-medium mb-6`}
            >
              {data?.stock > 0 ? "In Stock" : "Out of Stock"}
            </div>

            {/* Seller Info */}
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-200 rounded-full"></div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {shopProfile.name}
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">
                      (124 reviews)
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
                    className="bg-green-500 flex gap-2 text-white px-4 py-2 rounded-md h-fit text-sm"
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

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
              <div className="flex space-x-8">
                {["description", "reviews", "info"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`pb-4 font-medium capitalize transition ${
                      activeTab === tab
                        ? "text-green-600 border-b-2 border-green-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {tab === "reviews"
                      ? "Reviews (124)"
                      : tab === "info"
                      ? "Shop Info"
                      : tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            {activeTab === "description" && (
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  {data?.description}
                </p>
              </div>
            )}
            {activeTab === "reviews" && (
              <div className="flex flex-col gap-3 text-gray-700">
                {[...Array(10)].map((_, i) => (
                  <ReviewItemCard
                    key={i}
                    name="Ankur kumar"
                    review="The product is good and durable"
                  />
                ))}
              </div>
            )}
            {activeTab === "info" && (
              <div className="text-gray-700 space-y-2">
                {/* Shop Address */}
                {shopProfile?.address && (
                  <p className="text-sm">{shopProfile.address}</p>
                )}

                {/* Shop Timings */}
                {todaysTimings && (
                  <div className="flex flex-col gap-3">
                    <p className="flex gap-3 items-center text-sm text-[#4B4B4B]">
                      <Timer size={25} /> Opens: {todaysTimings.openTime} –
                      Closes: {todaysTimings.closeTime}
                    </p>
                  </div>
                )}

                <p
                  className={`text-sm ${
                    currentStatus === "Opened"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  Currently {currentStatus}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductEachPage;
