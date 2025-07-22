import { isAxiosError } from "axios";
import { setAccessToken, setRefreshToken } from "../services/tokenService";
import type {
  LoginResponse,
  RefreshTokenResponse,
} from "@/constants/auth.types";
import { toast } from "react-toastify";
import apiClient from "./apiClient";

export const login = async (formData: any) => {
  try {
    const res = await apiClient.post<LoginResponse>("auth/login", formData);
    console.log(res, "response");
    setAccessToken(res.data.accessToken);
    setRefreshToken(res.data.refreshToken);
  } catch (error) {
    console.error(error);

    if (isAxiosError(error)) {
      const message = error.response?.data?.message || "Something went wrong";
      toast.error(message);
    } else {
      toast.error("An unknown error occurred");
    }
  }
};

export const refreshAccessToken = async (
  refreshToken: string | null
): Promise<RefreshTokenResponse> => {
  if (!refreshToken) throw new Error("No refresh token found");
  const res = await apiClient.post<RefreshTokenResponse>("auth/refresh", {
    refresh_token: refreshToken,
  });
  return res.data;
};
