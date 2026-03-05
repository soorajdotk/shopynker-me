import {
  GalaryImage1,
  GalaryImage2,
  GalaryImage3,
} from "@/constants/ImageExport";
import {
  followShop,
  getShopBanner,
  getShopProductData,
  getShopProfile,
  unFollowShop,
  getShopReviews,
  createShopReview
} from "@/services/public/public_api";
import { Plus, Timer, Star, Camera, ChevronLeft } from "lucide-react";
import { toast } from "react-toastify";
import { FaFacebook } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { useParams, useLocation, useNavigate } from "react-router-dom";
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
import Header from "@/components/Navbar/Header";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { useAuth } from "@/context/AuthContext";

type timingsType = {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isClosedToday: boolean;
};

function ShopPage() {
  const [tabItemSelected, setTabItemSelected] = useState<string>("Products");
  const { shopId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const recentRef = useRef<HTMLDivElement | null>(null);
  // const [drawerOpen, setDrawerOpen] = useState(false); // 👈 Drawer state
  const [currentStatus, setCurrentStatus] = useState("Closed");
  const [todaysTimings, setTodaysTimings] = useState<timingsType | null>(null);

  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [selectedImages, setSelectedImages] = useState<string[]>([]);

  // Reviews Query
  const { data: reviewsData, refetch: refetchReviews } = useQuery({
    queryKey: ["shop-reviews", shopId],
    queryFn: () => getShopReviews(shopId!),
    enabled: !!shopId,
  });

  // Create Review Mutation
  const createReviewMutation = useMutation({
    mutationFn: (payload: { shopPublicId: string; starRating: number; comment?: string }) =>
      createShopReview(payload),
    onSuccess: () => {
      toast.success("Review posted successfully");
      setReviewText("");
      setReviewRating(0);
      setSelectedImages([]);
      refetchReviews();
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "Failed to post review");
    },
  });

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const urls = files.map((file) => URL.createObjectURL(file));
      setSelectedImages((prev) => [...prev, ...urls]);
    }
  };

  const handlePostReview = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (reviewRating === 0) return;

    createReviewMutation.mutate({
      shopPublicId: shopId!,
      starRating: reviewRating,
      comment: reviewText.trim() || undefined,
    });
  };

  const handleDeleteReview = (_id: number) => {
    // Backend API for delete not provided yet
    toast.info("Delete functionality not yet connected to backend");
  };

  const handleEditReview = (rev: any) => {
    setReviewText(rev.comment || "");
    setReviewRating(rev.starRating || 5);
    // Backend API for edit not provided yet
    toast.info("Edit functionality not yet connected to backend");
  };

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
    if (!user) {
      navigate("/login");
      return;
    }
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
      {/*    */}
      <div className="h-screen overflow-y-scroll md:hidden">

        {/* Main Page */}
        {isLoadingShopProfile ? (
          <ShopHeaderSkeleton />
        ) : (
          <header className="flex flex-col gap-3 p-5 sticky top-0 bg-white z-20">
            <div className="flex justify-between w-full">
              <ChevronLeft
                onClick={() => navigate(location.state?.from || "/shops")}
                className="p-2 size-8 rounded-full bg-[#F9F9F9] cursor-pointer hover:bg-[#ececec]"
              />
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
        <div className="px-5 mb-5 h-fit pb-2">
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
              <span className="text-sm text-gray-600">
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
                        className={`${currentStatus === "Opened"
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
                          className={`text-sm ${currentStatus === "Opened"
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
                      <>
                        <p className="text-sm">{shopProfile.address}</p>
                        {shopProfile?.location?.latitude && shopProfile?.location?.longitude && (
                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${shopProfile.location.latitude},${shopProfile.location.longitude}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors mt-2"
                          >
                            <IoLocationSharp size={18} />
                            View on Google Maps
                          </a>
                        )}
                      </>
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
                        className="bg-[#285E2C] rounded-full h-15 w-15 flex justify-center items-center text-[var(--color-secondary)] hover:bg-[#1A3E1D] transition-colors"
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
            // className="flex overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080]"
            className="
    sticky top-[72px] z-10
    bg-white
    flex items-center gap-x-2 sm:gap-x-4
    px-5 -mx-5               
    overflow-x-auto
    whitespace-nowrap
    border-b border-gray-200
    scrollbar-hide          
  " style={{ scrollbarWidth: "none" }}
          >
            {["Products", "TodaysSpecial", "Reviews", "Gallery", "About"].map(
              (tab) => (
                <span
                  key={tab}
                  className={`${tabItemSelected === tab ? "text-black" : ""
                    } p-3`}
                  onClick={() => setTabItemSelected(tab)}
                >
                  {tab === "Reviews" ? `Reviews (${reviewsData?.length || 0})` : tab}
                  <div
                    className={`${tabItemSelected === tab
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
              <span className="text-[#818181] text-sm">Reviews ({reviewsData?.length || 0})</span>
              {reviewsData?.map((rev: any) => (
                <ReviewItemCard
                  key={rev.id}
                  name={rev.reviewer?.username || "Anonymous"}
                  profileImg={rev.reviewer?.profileImage}
                  starRating={rev.starRating}
                  review={rev.comment || ""}
                  images={rev.images}
                  isOwner={rev.reviewerPublicId === user?.publicId}
                  onDelete={() => handleDeleteReview(rev.id)}
                  onEdit={() => handleEditReview(rev)}
                />
              ))}

              {/* Add Review Form */}
              <div className="mt-4 flex flex-col gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50">
                <h3 className="font-semibold text-gray-800 text-sm">Add a Review</h3>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      onClick={() => {
                        if (!user) {
                          navigate("/login");
                          return;
                        }
                        setReviewRating(star);
                      }}
                      className={`w-8 h-8 cursor-pointer transition-colors ${star <= reviewRating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-300 hover:text-yellow-400"
                        }`}
                    />
                  ))}
                </div>
                {reviewRating > 0 && (
                  <div className="flex flex-col gap-3 mt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <textarea
                      className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                      rows={4}
                      placeholder="Tell others about your experience"
                      value={reviewText}
                      onChange={(e) => setReviewText(e.target.value)}
                    ></textarea>

                    <label className="flex items-center gap-2 text-[#4b4b4b] cursor-pointer hover:bg-gray-100 w-fit p-2 rounded-md transition-colors border border-dashed border-gray-300">
                      <Camera className="w-5 h-5" />
                      <span className="text-sm font-medium">Add photos and videos</span>
                      <input type="file" multiple className="hidden" accept="image/*,video/*" onChange={handleImageSelect} />
                    </label>

                    {selectedImages.length > 0 && (
                      <div className="flex gap-2 overflow-x-auto py-2">
                        {selectedImages.map((src, idx) => (
                          <div key={idx} className="relative w-16 h-16 shrink-0">
                            <img src={src} className="w-full h-full object-cover rounded-md border border-gray-200" alt="Preview" />
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="flex justify-end mt-1">
                      <button
                        onClick={handlePostReview}
                        className={`bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium py-2 px-6 rounded-full text-sm ${createReviewMutation.isPending ? "opacity-50 cursor-not-allowed" : ""
                          }`}
                        disabled={createReviewMutation.isPending}
                      >
                        {createReviewMutation.isPending ? "Posting..." : "Post"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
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
              {shopProfile?.about || "No details available..."}
            </div>
          )}
        </div>
        <div className="pb-24"></div>
        <MobileNavbar />
      </div>

      {/* Desktop Version */}
      <Header requireHeaderInMobile={false}></Header>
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

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">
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

            {/* Google Maps Link */}
            {shopProfile?.location?.latitude && shopProfile?.location?.longitude && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${shopProfile.location.latitude},${shopProfile.location.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-600 hover:text-blue-800 text-sm font-medium transition-colors"
              >
                <IoLocationSharp size={20} />
                View on Google Maps
              </a>
            )}


            {/* Shop Timings */}
            {todaysTimings && (
              <div className="flex flex-col gap-3">
                <p className="flex gap-3 text-sm items-center text-[#4B4B4B]">
                  <Timer size={25} /> Opens: {todaysTimings.openTime} – Closes:{" "}
                  {todaysTimings.closeTime}
                </p>
              </div>
            )}

            <p
              className={`text-sm ${currentStatus === "Opened" ? "text-green-600" : "text-red-600"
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
                    className={`${tabItemSelected === tab ? "text-black" : ""
                      } p-3`}
                    onClick={() => setTabItemSelected(tab)}
                  >
                    {tab === "Reviews" ? `Reviews (${reviewsData?.length || 0})` : tab}
                    <div
                      className={`${tabItemSelected === tab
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
                <span className="text-[#818181] text-sm">Reviews ({reviewsData?.length || 0})</span>
                {reviewsData?.map((rev: any) => (
                  <ReviewItemCard
                    key={rev.id}
                    name={rev.reviewer?.username || "Anonymous"}
                    profileImg={rev.reviewer?.profileImage}
                    starRating={rev.starRating}
                    review={rev.comment || ""}
                    images={rev.images}
                    isOwner={rev.reviewerPublicId === user?.publicId}
                    onDelete={() => handleDeleteReview(rev.id)}
                    onEdit={() => handleEditReview(rev)}
                  />
                ))}

                {/* Add Review Form */}
                <div className="mt-4 flex flex-col gap-3 p-4 border border-gray-200 rounded-lg bg-gray-50">
                  <h3 className="font-semibold text-gray-800 text-sm">Add a Review</h3>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        onClick={() => {
                          if (!user) {
                            navigate("/login");
                            return;
                          }
                          setReviewRating(star);
                        }}
                        className={`w-8 h-8 cursor-pointer transition-colors ${star <= reviewRating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300 hover:text-yellow-400"
                          }`}
                      />
                    ))}
                  </div>
                  {reviewRating > 0 && (
                    <div className="flex flex-col gap-3 mt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                      <textarea
                        className="w-full border border-gray-300 rounded-xl p-3 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 resize-none"
                        rows={4}
                        placeholder="Tell others about your experience"
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                      ></textarea>

                      <label className="flex items-center gap-2 text-[#4b4b4b] cursor-pointer hover:bg-gray-100 w-fit p-2 rounded-md transition-colors border border-dashed border-gray-300">
                        <Camera className="w-5 h-5" />
                        <span className="text-sm font-medium">Add photos and videos</span>
                        <input type="file" multiple className="hidden" accept="image/*,video/*" onChange={handleImageSelect} />
                      </label>

                      {selectedImages.length > 0 && (
                        <div className="flex gap-2 overflow-x-auto py-2">
                          {selectedImages.map((src, idx) => (
                            <div key={idx} className="relative w-16 h-16 shrink-0">
                              <img src={src} className="w-full h-full object-cover rounded-md border border-gray-200" alt="Preview" />
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="flex justify-end mt-1">
                        <button
                          onClick={handlePostReview}
                          className={`bg-blue-600 hover:bg-blue-700 transition-colors text-white font-medium py-2 px-6 rounded-full text-sm ${createReviewMutation.isPending ? "opacity-50 cursor-not-allowed" : ""
                            }`}
                          disabled={createReviewMutation.isPending}
                        >
                          {createReviewMutation.isPending ? "Posting..." : "Post"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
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
