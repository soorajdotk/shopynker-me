import { useMutation } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { useRef } from "react";
import {
  asterisk_icon,
  shopynker_logo,
  shopynker_name,
} from "@/constants/IconExport";
import { useNavigate } from "react-router-dom";
import { number } from "yup";
import { useAuth } from "@/context/AuthContext";
import { API_URL } from "@/constants/url";
import type { LoginResponse } from "@/constants/auth.types";
import axios from "axios";
import { toast } from "react-toastify";
import type { VerifyType } from "@/components/Register/types/VerifyType";

const LoginWithOTP = () => {
  const navigate = useNavigate();
  const phoneInputRef = useRef<HTMLInputElement | null>(null);

  // react-query mutation for OTP
  const { mutate: requestOtp, isPending } = useMutation({
    mutationFn: async (data: { phone: string }) => {
      const res = await axios.post(
        `${API_URL}auth/request-otp`,
        data
      );
      return res.data;
    },
    onSuccess: (res) => {
      toast.success(res.message);
      navigate("/verify-OTP", {
        state: { phone: phoneInputRef.current?.value },
      });
    },
    onError: (error: any) => {
      toast.error(error);
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const phone = phoneInputRef.current?.value || "";
    if (!phone) {
      alert("⚠️ Please enter a phone number");
      return;
    }
    requestOtp({ phone });
  };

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
          Login With OTP
        </h1>

        {/* Phone Input */}
        <input
          ref={phoneInputRef}
          type="tel"
          placeholder="Enter Phone Number"
          className="w-full border border-gray-300 rounded-lg p-2 text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Submit Button */}
        <input
          disabled={isPending}
          type="submit"
          className="bg-[#014075] cursor-pointer text-[#F9F9F9] rounded-xl w-full py-2 hover:bg-[#023a68] text-center active:bg-[#00294a] active:scale-95"
          value={isPending ? "Loading..." : "Get OTP"}
        />
      </div>
    </form>
  );
};

export default LoginWithOTP;
