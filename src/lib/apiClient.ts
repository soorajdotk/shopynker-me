import axios, { AxiosError } from "axios";
import type { AxiosInstance, AxiosRequestConfig } from "axios";
import { API_URL } from "@/constants/url";
import {
  clearTokens,
  getAccessToken,
  setAccessToken,
  getRefreshToken,
  setRefreshToken,
} from "@/services/tokenService";
import { addToQueue, processQueue } from "@/utils/processQueue";
import { refreshAccessToken } from "./auth";
import { queryClient } from "@/lib/queryClient";

interface CustomAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;

/* 🟢 Attach Access Token to every request */
apiClient.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    // Only attach token if it exists
    console.log("Sending token:", token);

    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/* 🔴 Handle responses (401s and x-token-expired header) */
apiClient.interceptors.response.use(
  (response) => {
    // 🟡 If API indicates the token is about to expire, trigger silent refresh
    if (response.headers["x-token-expired"] === "true") {
      console.log("Token expired header detected → silent refresh");
      triggerSilentRefresh();
    }
    return response;
  },
  async (error: AxiosError) => {
    if (!error.config || !error.response) return Promise.reject(error);

    const originalRequest = error.config as CustomAxiosRequestConfig;

    // 🟥 Handle 401 (Unauthorized)
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Check if this is a public endpoint - don't redirect to login
      const publicEndpoints = [
        '/shops/',
        '/shop-profile/',
        '/products/',
        '/shop/review',
        '/banners'
      ];

      const isPublicEndpoint = publicEndpoints.some(endpoint =>
        originalRequest.url?.includes(endpoint)
      );

      // If it's a public endpoint and user has no token, just reject without redirect
      const hasToken = getAccessToken() || getRefreshToken();
      if (isPublicEndpoint && !hasToken) {
        return Promise.reject(error);
      }

      // 🟠 If refresh already in progress → queue this request
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          addToQueue({ resolve, reject });
        })
          .then((token) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      isRefreshing = true;

      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        clearTokens();
        window.location.href = "/login";
        return Promise.reject("No refresh token found");
      }

      try {
        const response = await refreshAccessToken(refreshToken);

        setAccessToken(response.accessToken);
        setRefreshToken(response.refreshToken);
        processQueue(null, response.accessToken);

        if (originalRequest.headers) {
          originalRequest.headers.Authorization = `Bearer ${response.accessToken}`;
        }

        return apiClient(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr, null);
        clearTokens();
        window.location.href = "/login";
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

/* 🔄 Trigger silent refresh from header-based expiry */
async function triggerSilentRefresh() {
  if (isRefreshing) return;

  isRefreshing = true;
  const refreshToken = getRefreshToken();
  if (!refreshToken) return logoutUser();

  try {
    const response = await refreshAccessToken(refreshToken);
    setAccessToken(response.accessToken);
    setRefreshToken(response.refreshToken);
    queryClient.invalidateQueries();
    console.log("Silent refresh successful.");
  } catch (err) {
    console.error("Silent refresh failed:", err);
    logoutUser();
  } finally {
    isRefreshing = false;
  }
}

/* 🚪 Clear tokens and redirect to login */
function logoutUser() {
  clearTokens();
  window.location.href = "/login";
}

export default apiClient;
