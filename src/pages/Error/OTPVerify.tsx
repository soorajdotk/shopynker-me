import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRef } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";

import apiClient from "@/lib/apiClient"; // (you might not need this here anymore if you use axios directly)
import { useAuth } from "@/context/AuthContext";
import type { LoginResponse } from "@/constants/auth.types";
import { API_URL } from "@/constants/url";
import {
  asterisk_icon,
  shopynker_logo,
  shopynker_name,
} from "@/constants/IconExport";

const OTPVerify = () => {
  const otpInputRef = useRef<HTMLInputElement | null>(null);
  const location = useLocation();
  const { phone } = location.state || {};
  const { verifyOTP, user } = useAuth();

  // react-query mutation for OTP verify
  const { mutate: verifyOtp, isPending } = useMutation({
    mutationFn: async (data: { phone: string; otp: string }) => {
      const res = await axios.post<LoginResponse>(
        `${API_URL}auth/otp-login`,
        data
      );
      return res.data;
    },
    onSuccess: (res) => {
      verifyOTP(res);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || "OTP verification failed");
    },
  });

  // handle submit with validation
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otp = otpInputRef.current?.value.trim() || "";

    // Required
    if (!otp) {
      toast.error("⚠️ Please enter the OTP");
      return;
    }

    // Must be exactly 6 digits
    if (!/^\d{6}$/.test(otp)) {
      toast.error("⚠️ OTP must be exactly 6 digits");
      return;
    }

    verifyOtp({ phone, otp });
  };

  // redirect if user already logged in
  if (user)
    return (
      <Navigate
        to={
          user?.role === "admin"
            ? "/admin"
            : user?.role === "shop"
            ? "/shop"
            : "/"
        }
      />
    );

  return (
    <form
      onSubmit={onSubmit}
      className="w-full justify-center items-center min-h-screen flex flex-col bg-[#F9F9F9] relative overflow-hidden max-sm:justify-end"
    >
      {/* Background Texts */}
      <h1
        className="text-transparent absolute -top-36 -left-60 text-center text-nowrap w-full font-bold max-sm:text-[250px] text-[300px]"
        style={{ WebkitTextStroke: "1px #DCDCDC" }}
      >
        Shopynker
      </h1>

      {/* Logo Section */}
      <div className="flex items-center flex-col p-10 -mt-32 z-20">
        <img src={shopynker_logo} alt="shopynker logo" className="w-20" />
        <img src={shopynker_name} alt="shopynker name" className="w-60" />
      </div>

      <img
        src={asterisk_icon}
        alt="asterisk"
        className="absolute translate-0 left-[31%] top-[27%] z-10 max-sm:hidden"
      />

      {/* OTP Form Box */}
      <div className="flex w-96 max-sm:w-full bg-white p-10 rounded-2xl flex-col gap-4 z-20 max-sm:p-5 justify-center items-center">
        <h1 className="text-3xl w-full text-center font-medium max-sm:text-2xl">
          Enter The OTP
        </h1>

        {/* OTP Input */}
        <input
          ref={otpInputRef}
          type="text"
          inputMode="numeric" // numeric keyboard on mobile
          pattern="\d{6}" // HTML validation
          maxLength={6}
          placeholder="Enter 6-digit OTP"
          className="w-full border border-gray-300 rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Submit Button */}
        <input
          disabled={isPending}
          type="submit"
          className="bg-[#014075] cursor-pointer text-[#F9F9F9] rounded-xl w-full py-2 hover:bg-[#023a68] text-center active:bg-[#00294a] active:scale-95"
          value={isPending ? "Verifying..." : "Verify"}
        />
      </div>
    </form>
  );
};

export default OTPVerify;
