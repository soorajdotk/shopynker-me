import axios from "axios";
import type {
  LoginResponse,
  RefreshTokenResponse,
} from "@/constants/auth.types";
import { API_URL } from "@/constants/url";
import type { LoginType } from "@/components/Register/types/LoginType";

export const login = async (formData: LoginType): Promise<LoginResponse> => {
  const res = await axios.post<LoginResponse>(`${API_URL}auth/login`, formData);
  return res.data;
};

export const loginwithOTPRequestOTP = async (data: { phone: string }) => {
  const res = await axios.post(`${API_URL}auth/request-otp`, data);
  return res.data;
};

export const verifyPasswordOTP = async (data: { phone: string; otp: string }) => {
  const res = await axios.post(`${API_URL}auth/otp-login`, data);
  return res.data;
};

export const forgetPasswordRequestOTP = async (data: { phone: string }) => {
  const res = await axios.post(`${API_URL}auth/forgot-password`, data);
  return res.data;
};

export const VerifyResetOtp = async (data: { phone: string, otp:string }) => {
  const res = await axios.post(`${API_URL}auth/verify-reset-otp`, data);
  return res.data;
};

export const changePassword = async (data: { resetToken: string, newPassword:string }) => {
  const res = await axios.post(`${API_URL}auth/reset-password`, data);
  return res.data;
};

export const refreshAccessToken = async (
  refreshToken: string | null
): Promise<RefreshTokenResponse> => {
  if (!refreshToken) throw new Error("No refresh token found");

  const res = await axios.post<RefreshTokenResponse>(`${API_URL}auth/refresh`, {
    refresh_token: refreshToken,
  });

  return res.data;
};
