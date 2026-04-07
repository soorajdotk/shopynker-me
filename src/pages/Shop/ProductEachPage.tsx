import { Biohazard, Menu, Plus, Star, Timer, Camera, ChevronLeft, Heart, Share2 } from "lucide-react";
import { useEffect, useState } from "react";
import ImageSlider from "../../components/Image Slider/ImageSlider";

import { useNavigate, useParams, useLocation } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  followShop,
  getEachProductData,
  getShopProfile,
  unFollowShop,
  getShopReviews,
  createShopReview,
  addFavorites,
  removeFavorites,
  getUserFavorites,
} from "@/services/public/public_api";
import ReviewItemCard from "@/components/Items Cards/ReviewItemCard";
import Drawer from "@/components/Drawer/Drawer"; // ✅ import Drawer
import ProductProfileSkeleton from "@/components/Skeleton/ProductProfileSkeleton";
import ImageSliderSkeleton from "@/components/Skeleton/ImageSliderSkeleton";
import Header from "@/components/Navbar/Header";
import { toast } from "react-toastify";
import MobileNavbar from "@/components/Navbar/MobileNavbar";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { ThemeProvider, useTheme } from "@/context/ThemeContext";
import { layouts, fonts } from "@/constants/themeConfig";

type timingsType = {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isClosedToday: boolean;
};


function ProductEachPage() {
  const { theme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, user } = useAuth();
  const queryClient = useQueryClient();
  const [todaysTimings, setTodaysTimings] = useState<timingsType | null>(null);
  const [currentStatus, setCurrentStatus] = useState("Closed");
  const { productId, shopId } = useParams<{
    shopId: string;
    productId: string;
  }>();

  const [tabItemSelected, setTabItemSelected] = useState<string>("All");
  const [activeTab, setActiveTab] = useState("description");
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

  // Favorite Logic
  const { data: favorites = [] } = useQuery({
    queryKey: ["user-favorites"],
    queryFn: getUserFavorites,
    enabled: !!user,
  });

  const isFavorited = favorites.some((fav: any) => fav.id === Number(productId));

  const toggleFavoriteMutation = useMutation({
    mutationFn: async () => {
      if (isFavorited) {
        return removeFavorites(shopId!, Number(productId));
      } else {
        return addFavorites(shopId!, Number(productId));
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-favorites"] });
      toast.success(isFavorited ? "Removed from favorites" : "Added to favorites");
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.message || "Failed to update favorites");
    },
  });

  const handleToggleFavorite = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    toggleFavoriteMutation.mutate();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: data?.name,
        text: data?.description,
        url: window.location.href,
      }).catch(console.error);
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      const urls = files.map((file) => URL.createObjectURL(file));
      setSelectedImages((prev) => [...prev, ...urls]);
    }
  };

  const [drawerOpen, setDrawerOpen] = useState(false); // ✅ Drawer state
  const [activeIMG, setActiveIMG] = useState(0);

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
    toast.info("Delete functionality not yet connected to backend");
  };

  const handleEditReview = (rev: any) => {
    setReviewText(rev.comment || "");
    setReviewRating(rev.starRating || 5);
    toast.info("Edit functionality not yet connected to backend");
  };

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["each-product-data", shopId, productId],
    queryFn: () => getEachProductData(shopId!, Number(productId)),
  });

  const {
    data: shopProfile,
  } = useQuery({
    queryKey: ["shop-profile", shopId],
    queryFn: () => getShopProfile(shopId!),
  });

  useEffect(() => {
    if (shopProfile) {
      setFollow(shopProfile.isFollowing);
    }
  }, [shopProfile]);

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
    <div className={`${layouts[theme.layout as keyof typeof layouts] || layouts.modern} ${fonts[theme.font as keyof typeof fonts] || fonts.poppins} w-full min-h-screen bg-white`}>
      <div className="flex flex-col md:hidden">
        {/* ✅ Drawer */}
        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          items={[
            {
              label: "Profile",
              onClick: () => {
                setDrawerOpen(false);
                navigate("/Profile");
              }
            },
            {
              label: "Orders",
              onClick: () => {
                setDrawerOpen(false);
                navigate("/orders");
              }
            },
            {
              label: "Settings",
              onClick: () => {
                setDrawerOpen(false);
                navigate("/profile#Accountsettings");
              }
            },
            {
              label: "Logout",
              danger: true,
              onClick: () => {
                setDrawerOpen(false);
                logout();
                toast.success("Logged out successfully");
              }
            },
          ]}
        />

        {/* Floating Header */}
        <header className="flex w-full px-4 pt-6 absolute top-0 z-30 justify-between items-center pointer-events-none">
          {/* Left side: Back Button */}
          <div className="pointer-events-auto">
            <button
               onClick={() => navigate(location.state?.from || "/products")}
               className="p-2.5 rounded-full bg-white/40 backdrop-blur-md text-gray-900 border border-white/40 shadow-lg hover:bg-white/60 transition-all active:scale-95"
            >
              <ChevronLeft size={22} />
            </button>
          </div>

          {/* Shop identity in a capsule at the center-right */}
          <div 
             onClick={() => navigate(`/store/${shopId}`)}
             className="pointer-events-auto flex items-center gap-2 px-1.5 py-1.5 pr-4 bg-white/80 backdrop-blur-md rounded-full border border-white/40 shadow-md animate-in fade-in slide-in-from-top-4 duration-700"
          >
            {shopProfile?.profileImage ? (
              <img src={shopProfile.profileImage} className="w-8 h-8   rounded-full object-cover border border-white/50" alt="" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-[10px]"><Biohazard size={14}/></div>
            )}
            <span className="text-xs font-bold text-gray-900 truncate max-w-[120px]">{shopProfile?.name}</span>
          </div>

          {/* Right side: Share and Favorite Buttons */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <button
              onClick={handleShare}
              className="p-2.5 hidden sm:flex rounded-full bg-white/40 backdrop-blur-md text-gray-900 border border-white/40 shadow-lg hover:bg-white/60 transition-all active:scale-95"
            >
              <Share2 size={20} />
            </button>
            <button
              onClick={handleToggleFavorite}
              className="p-2.5 rounded-full bg-white/40 backdrop-blur-md text-gray-900 border border-white/40 shadow-lg hover:bg-white/60 transition-all active:scale-95"
            >
              <Heart 
                size={20} 
                className={isFavorited ? "fill-red-500 text-red-500" : "text-gray-900"} 
              />
            </button>
            <button
              onClick={() => setDrawerOpen(true)}
              className="p-2.5 rounded-full bg-white/40 backdrop-blur-md text-gray-900 border border-white/40 shadow-lg hover:bg-white/60 transition-all active:scale-95"
            >
              <Menu size={20} />
            </button>
          </div>
        </header>

        {/* Immersive Slider Section with Gap */}
        <div className="bg-white px-4 pt-5 pb-5">
           <div className="relative overflow-hidden rounded-[40px] shadow-xl z-10 border border-gray-100">
             {isLoading ? (
               <ImageSliderSkeleton rounded={false} height="h-[430px]" />
             ) : (
               <ImageSlider
                 slides={data?.images}
                 height="h-[300px]"
                 dotBGColor="#D2E830"
                 autoPlayInterval={4000}
                 datatype="String[]"
                 showNumberIndicator={false}
                 showArrows={false}
               />
             )}
           </div>
        </div>


        {/* Tabs */}
        <div
          className="flex bg-white my-5 px-1 overflow-x-scroll cursor-pointer justify-start font-medium text-[#00000080] sticky top-0 z-10"
          style={{ scrollbarWidth: "none" }}
        >
          {["All", "Description", "Reviews", "Info"].map((tab) => (
            <div
              key={tab}
              className={`p-3 ${tabItemSelected === tab ? "text-black" : ""}`}
              onClick={() => setTabItemSelected(tab)}
            >
              {tab}
              <div
                className={`${tabItemSelected === tab
                  ? "h-1 bg-black rounded-2xl transition-all duration-400"
                  : ""
                  }`}
              ></div>

            </div>
          ))}
        </div>

        {/* Content */}
        <div className="px-5 pb-5">
          {isLoading ? (
            <ProductProfileSkeleton />
          ) : (
            <>
              {(tabItemSelected === "All" || tabItemSelected === "Description") && (
                <div id="Description" className="flex flex-col scroll-mt-[50px]">
                  <span className="font-semibold text-xl">{data.name}</span>
                  <span
                    className="text-[13px] text-[#818181] mt-1"
                  >
                    {data.description}
                  </span>

                  <div className="flex gap-2 mt-3 items-center">
                    <span className="font-semibold text-[17px]">
                      ${data.offerPrice ? data.offerPrice : data.price}
                    </span>
                    {data.offerPrice && (
                      <span className="font-semibold text-[15px] text-[#818181] line-through">
                        ${data.price}
                      </span>
                    )}
                  </div>
                </div>
              )}

              {(tabItemSelected === "All" || tabItemSelected === "Reviews") && (
                <div
                  id="Reviews"
                  className="flex flex-col gap-3 mt-5 scroll-mt-[60px]"
                >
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
                          <Button
                            onClick={handlePostReview}
                            className={`px-6 rounded-full text-sm ${createReviewMutation.isPending ? "opacity-50 cursor-not-allowed" : ""
                              }`}
                            disabled={createReviewMutation.isPending}
                          >
                            {createReviewMutation.isPending ? "Posting..." : "Post"}
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {(tabItemSelected === "All" || tabItemSelected === "Info") && (
                <div id="Info" className="flex flex-col gap-3 mt-5 scroll-mt-[60px]">


                  {/* Shop Address */}
                  {shopProfile?.address && (
                    <p className="text-sm text-gray-700">{shopProfile.address}</p>
                  )}

                  {/* Shop Timings */}
                  {todaysTimings && (
                    <p className="flex gap-2 items-center text-sm text-[#4B4B4B]">
                      <Timer size={18} />
                      Opens: {todaysTimings.openTime} – Closes: {todaysTimings.closeTime}
                    </p>
                  )}

                  {/* Current Status */}
                  <p
                    className={`text-sm font-medium ${currentStatus === "Opened" ? "text-green-600" : "text-red-600"
                      }`}
                  >
                    Currently {currentStatus}
                  </p>
                </div>
              )}
            </>
          )}
        </div>
        <div className="pb-24"></div>
        <MobileNavbar />
      </div>

      <div>
        <Header requireHeaderInMobile={false}></Header>

        <div className="bg-white flex-row h-screen hidden p-10 gap-5 md:flex">
          {/* Product Img */}
          <div className="flex flex-col gap-3 flex-1">
            {/* Main Image */}
            <div className="rounded-lg overflow-hidden h-80 w-full">
              <img
                src={data?.images?.[activeIMG]}
                alt={data?.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500 ease-in-out cursor-pointer"
              />
            </div>

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-4 gap-3 flex-1">
              {data?.images?.slice(0, 4).map((img: string, i: number) => (
                <img
                  key={i}
                  src={img || "/placeholder.png"}
                  alt={`${data?.name} preview ${i + 1}`}
                  onClick={() => setActiveIMG(i)}
                  className={`${activeIMG === i ? "border-2 border-green-400" : ""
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
            <div className="flex items-center gap-4 mb-2">
              <div className="text-4xl font-bold text-gray-900">
                ${data?.offerPrice ? data.offerPrice : data?.price}
              </div>
              {data?.offerPrice && (
                <div className="text-2xl font-semibold text-gray-500 line-through">
                  ${data?.price}
                </div>
              )}
            </div>
            <div
              className={`${data?.stock > 0 ? "text-green-600 " : "text-red-600 "
                } font-medium mb-6`}
            >
              {data?.stock > 0 ? "In Stock" : "Out of Stock"}
            </div>

            {/* Seller Info */}
            <div className="flex items-center justify-between bg-gray-50 rounded-lg p-4 mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-orange-200 rounded-full">
                  {shopProfile?.profileImage ? (
                    <img
                      src={shopProfile.profileImage}
                      alt={shopProfile.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-white font-bold">
                        {shopProfile?.name?.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">
                    {shopProfile?.name}
                  </div>
                  <div className="flex items-center space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-1">
                      ({reviewsData?.length || 0} reviews)
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-3">
                {isFollow === null ? (
                  ""
                ) : (
                  <Button
                    onClick={handleFollowUnFollow}
                    className="h-fit rounded-full text-sm"
                  >
                    {isFollow ? (
                      "Following"
                    ) : (
                      <span className="flex gap-1">
                        <Plus className="size-5" /> Follow
                      </span>
                    )}
                  </Button>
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
                    className={`pb-4 font-medium capitalize transition ${activeTab === tab
                      ? "text-green-600 border-b-2 border-green-600"
                      : "text-gray-600 hover:text-gray-900"
                      }`}
                  >
                    {tab === "reviews"
                      ? `Reviews (${reviewsData?.length || 0})`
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
              <div className="flex flex-col gap-4 text-gray-700 max-h-[400px] overflow-y-auto pr-2">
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
                  className={`text-sm ${currentStatus === "Opened"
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
    </div>
  );
}

const ProductEachPageWrapper = () => {
  const { shopId } = useParams<{ shopId: string }>();
  return (
    <ThemeProvider shopId={shopId}>
      <ProductEachPage />
    </ThemeProvider>
  );
};

export default ProductEachPageWrapper;
