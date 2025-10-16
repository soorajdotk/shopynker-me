import { isAxiosError } from "axios";
import { toast } from "react-toastify";
import apiClient from "@/lib/apiClient";

const registerUser = async (formData: any) => {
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
}: {
  lat: number;
  lng: number;
  distance?: number | null;
}) => {
  const response = await apiClient.get("/shops/nearby", {
    params: {
      lat,
      lng,
      distance,
    },
  });

  return response.data.data;
};

const getNearByShopsProduct = async ({
  lat,
  lng,
  distance,
}: {
  lat: number;
  lng: number;
  distance?: number | null;
}) => {
  const response = await apiClient.get("/products/nearby", {
    params: {
      lat,
      lng,
      distance,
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

const getFollowing = async () => {
  const res = await apiClient.get("/users/me/following");
  return res.data.data;
};

const getQRCoins = async () => {
  const res = await apiClient.patch(`/coins/qr-scan/123456`, {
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
  getFollowing,
  getQRCoins,
  getCoinsSummary,
  getUserFavorites,
  removeFavorites,
  addFavorites
};
