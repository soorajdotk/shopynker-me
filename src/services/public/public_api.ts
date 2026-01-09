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

const getShopReview = async (shopPublicId: string) => {
  const res = await apiClient.get("/shop/review", {
    params: {
      shopPublicId,
    },
  });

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

const PostReview = async (payload: { starRating: number; comment: string }) => {
  const res = await apiClient.post("/shop/review", payload);
  return res.data;
};

export {
  PostReview,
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
  getShopReview,
};
