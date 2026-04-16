import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";

const registerUser = async (formData: unknown) => {
  try {
    const response = await apiClient.post("/users", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    toast.success("Registration successful");
    return response.status;
  } catch (error) {
    console.error(error);
    if (isAxiosError(error)) {
      const message = error.response?.data?.message || "Invalid credentials";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};




const getNearByShops = async ({
  lat,
  lng,
  distance,
  categoryId,
  search,
}: {
  lat: number;
  lng: number;
  distance?: number | null;
  categoryId?: number | null;
  search?: string;
}) => {
  const response = await apiClient.get("/shops/nearby", {
    params: {
      lat,
      lng,
      distance,
      ...(categoryId ? { categoryId } : {}),
      search,
    },
  });

  return response.data.data;
};

const getCategoriesShop = async (type: string) => {
  const response = await apiClient.get("/categories", {
    params: {
      type,
    },
  });

  return response.data.data;
};

const getNearByShopsProduct = async ({
  lat,
  lng,
  distance,
  search,
}: {
  lat: number;
  lng: number;
  distance?: number | null;
  search?: string;
}) => {
  const response = await apiClient.get("/products/nearby", {
    params: {
      lat,
      lng,
      distance,
      search,
    },
  });

  return response.data.data;
};

const getEachProductData = async (shopId: string, productId: number) => {
  const res = await apiClient.get(`/shops/${shopId}/products/${productId}`);
  return res.data.data;
};

const getShopProductData = async (shopId: string) => {
  const res = await apiClient.get(`/shops/${shopId}/products`);
  return res.data.data;
};

const getShopBanner = async (shopId: string) => {
  const res = await apiClient.get(`/shop-profile/${shopId}/banners`);
  return res.data.data;
};

const followShop = async (shopId: string) => {
  const res = await apiClient.post(`/shop-profile/${shopId}/follow`);
  return res.data;
};

const unFollowShop = async (shopId: string) => {
  const res = await apiClient.delete(`/shop-profile/${shopId}/unfollow`);
  return res.data;
};

const getShopProfile = async (shopId: string) => {
  const res = await apiClient.get(`/shop-profile/${shopId}/public`);
  return res.data.data;
};

const getBannerData = async () => {
  const res = await apiClient.get(`/home/banners`);
  return res.data.data;
};

const getNotificationData = async () => {
  const res = await apiClient.get("/notifications/me");
  return res.data.data;
};
// const getNotificationData = async () => {
//     console.log("📡 Calling /notifications API...");

//     const token = localStorage.getItem("accessToken");
//     console.log("🔐 Token being used:", token);

//     try {
//         const response = await apiClient.get("/notifications");

//         console.log("✅ API Success Response:", response.data);

//         return response.data;
//     } catch (error: any) {
//         console.log("❌ API Error Status:", error?.response?.status);
//         console.log("❌ API Error Data:", error?.response?.data);
//         console.log("❌ Full Error Object:", error);

//         throw error;
//     }
// };
// ================================
// 🔔 USER NOTIFICATION APIs
// ================================

// Get Notification Count (all or unread)
const getNotificationCount = async (all: boolean = false) => {
  const res = await apiClient.get("/notifications/count", {
    params: { all },
  });
  return res.data.data;
};

// Get Unread Notification Count
const getUnreadNotificationCount = async () => {
  const res = await apiClient.get("/notifications/unread-count");
  return res.data.count;
};

// Mark Single Notification As Read
const markNotificationAsRead = async (notificationId: number) => {
  const res = await apiClient.patch(
    `/notifications/${notificationId}/read`
  );
  return res.data;
};

// Mark All Notifications As Read
const markAllNotificationsAsRead = async () => {
  const res = await apiClient.patch("/notifications/mark-all-read");
  return res.data;
};

// Clear My Notifications
const clearMyNotifications = async () => {
  const res = await apiClient.delete(
    "/notifications/me/clear-all"
  );
  return res.data;
};

const getFollowing = async () => {
  const res = await apiClient.get("/users/me/following");
  return res.data.data;
};

const getQRCoins = async (location: string, referralCode: string) => {
  const res = await apiClient.patch(`/coins/qr-scan/${referralCode}`, {
    location: location,
  });
  return res.data;
};

const getCoinsSummary = async (publicId: string | undefined) => {
  const res = await apiClient.get(`/coins/summary/user/${publicId}`);
  return res.data.data;
};

const getUserFavorites = async () => {
  const res = await apiClient.get("/products/favorites");
  return res.data.data || [];
};

const removeFavorites = async (shopId: string, productId: number) => {
  const res = await apiClient.delete(
    `/shops/${shopId}/products/${productId}/favorite`
  );
  return res.data.data;
};

const addFavorites = async (shopId: string, productId: number) => {
  const res = await apiClient.patch(
    `/shops/${shopId}/products/${productId}/favorite`
  );
  return res.data.data;
};

const redeemReward = async (payload: { address: string; rewardId: number }) => {
  const res = await apiClient.post("/rewards/redeem", payload);
  return res.data;
};

const coinsDetails = async (publicId: string | null) => {
  const res = await apiClient.get(`/coins/me?shopPublicId=${publicId}`);
  return res.data.data;
};

const rewards = async () => {
  const res = await apiClient.get("/rewards");
  return res.data.data;
};

const usersCoins = async () => {
  const res = await apiClient.get("/users/coins");
  return res.data.data;
};

const getUserData = async () => {
  const res = await apiClient.get("/users/me");
  return res.data.data;
};

const getTrendingProducts = async () => {
  const res = await apiClient.get("/products/trending");
  return res.data.data;
};

const getRecentlyViewedProducts = async () => {
  const res = await apiClient.get("/products/recently-viewed");
  return res.data.data;
};



const getPublicTodaysSpecial = async (shopId: string) => {
  const res = await apiClient.get(`/shops/${shopId}/products/todays-special`);
  return res.data.data;
};

const getShopReviews = async (shopPublicId: string) => {
  const res = await apiClient.get("/shop/review", {
    params: { shopPublicId }
  });
  return res.data.data;
};

const createShopReview = async (payload: { shopPublicId: string; starRating: number; comment?: string }) => {
  const res = await apiClient.post("/shop/review", payload);
  return res.data;
};

export {
  registerUser,
  getNearByShops,
  getNearByShopsProduct,
  getEachProductData,
  getShopProductData,
  getShopBanner,
  followShop,
  unFollowShop,
  getShopProfile,
  getBannerData,
  getNotificationData,
  getNotificationCount,
  getUnreadNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  clearMyNotifications,
  getFollowing,
  getQRCoins,
  getCoinsSummary,
  getUserFavorites,
  removeFavorites,
  addFavorites,
  getCategoriesShop,
  redeemReward,
  coinsDetails,
  rewards,
  usersCoins,
  getUserData,
  getTrendingProducts,
  getRecentlyViewedProducts,
  getPublicTodaysSpecial,
  getShopReviews,
  createShopReview
};