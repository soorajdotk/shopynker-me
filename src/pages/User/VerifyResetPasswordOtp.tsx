import {
  asterisk_icon,
  shopynker_logo,
  shopynker_name,
} from "@/constants/IconExport";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { VerifyResetOtp, forgetPasswordRequestOTP } from "@/lib/auth"; // ✅ import resend API
import { useEffect, useState } from "react";

// ✅ Yup schema for OTP validation
const schema = yup.object({
  otp: yup
    .string()
    .required("Please enter the OTP")
    .matches(/^\d{6}$/, "OTP must be exactly 6 digits"),
});

type FormValues = yup.InferType<typeof schema>;

const VerifyResetPasswordOtp = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { phone } = location.state || {};

  // 🕒 Timer state
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes
  const [canResend, setCanResend] = useState(false);

  // ⏳ Countdown logic
  useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  // 🧠 React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  // 🔐 Verify OTP mutation
  const {
    mutate: verifyOtp,
    isPending: isVerifying,
  } = useMutation({
    mutationFn: VerifyResetOtp,
    onSuccess: (res) => {
      toast.success(res.message || "OTP verified successfully!");
      navigate("/reset-password", { state: { resetToken: res.resetToken } });
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const message =
        (Array.isArray(error?.response?.data?.message)
          ? error.response.data.message[0]
          : error?.response?.data?.message) ||
        error?.message ||
        "Failed to verify OTP";

      toast.error(message);
    },
  });

  // 🔁 Resend OTP mutation
  const {
    mutate: resendOtp,
    isPending: isResending,
  } = useMutation({
    mutationFn: async () => {
      if (!phone) throw new Error("Missing phone number");
      const res = await forgetPasswordRequestOTP({ phone }); 
      return res;
    },
    onSuccess: (res) => {
      toast.success(res?.message || "OTP resent successfully!");
      setTimeLeft(300); // reset timer
      setCanResend(false);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const message =
        (Array.isArray(error?.response?.data?.message)
          ? error.response.data.message[0]
          : error?.response?.data?.message) ||
        error?.message ||
        "Failed to resend OTP";
      toast.error(message);
    },
  });

  // ✅ Submit handler
  const onSubmit = (data: FormValues) => {
    if (!phone) {
      toast.error("Missing phone number. Please try again.");
      navigate("/forgot-password");
      return;
    }
    verifyOtp({ phone, otp: data.otp });
  };

  // ⏰ Format MM:SS
  const minutes = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const seconds = String(timeLeft % 60).padStart(2, "0");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full justify-center items-center min-h-screen flex flex-col bg-[#014075] relative overflow-hidden max-sm:justify-end"
    >
      {/* Background Text */}
      <h1
        className="text-transparent absolute -top-36 -left-60 text-center text-nowrap w-full font-bold max-sm:text-[250px] text-[300px]"
        style={{ WebkitTextStroke: "1px #DCDCDC" }}
      >
        Shopynker
      </h1>

      {/* Logo Section */}
      <div className="flex items-center flex-col z-20">
        <img src={shopynker_logo} alt="shopynker logo" className="w-35" />
        <img src={shopynker_name} alt="shopynker name" className="w-60" />
      </div>

      {/* Background Asterisk */}
      <img
        src={asterisk_icon}
        alt="asterisk"
        className="absolute translate-0 left-[31%] top-[27%] z-10 max-sm:hidden"
      />

      {/* OTP Box */}
      <div className="flex w-96 max-sm:w-full bg-white p-10 rounded-t-2xl md:rounded-2xl flex-col gap-4 z-20 max-sm:p-5 justify-center items-center">
        <h1 className="text-3xl w-full text-center font-medium max-sm:text-2xl">
          Verify OTP
        </h1>

        {/* OTP Input */}
        <div className="w-full">
          <input
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter 6-digit OTP"
            {...register("otp")}
            className={`w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 ${
              errors.otp
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
            }`}
          />
          {errors.otp && (
            <p className="text-red-500 text-sm mt-1 text-center">
              {errors.otp.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isValid || isVerifying}
          className={`rounded-xl w-full py-2 text-[#F9F9F9] text-center transition-all duration-150 ${
            !isValid || isVerifying
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#014075] hover:bg-[#023a68] active:bg-[#00294a] active:scale-95"
          }`}
        >
          {isVerifying ? "Verifying..." : "Verify OTP"}
        </button>

        {/* Timer + Resend */}
        <div className="text-center mt-2 text-sm">
          {!canResend ? (
            <p className="text-gray-600">
              Resend OTP in{" "}
              <span className="font-semibold text-[#014075]">
                {minutes}:{seconds}
              </span>
            </p>
          ) : (
            <button
              type="button"
              onClick={() => resendOtp()}
              disabled={isResending}
              className={`text-[#014075] font-semibold hover:underline ${
                isResending && "opacity-50 cursor-not-allowed"
              }`}
            >
              {isResending ? "Resending..." : "Resend OTP"}
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

export default VerifyResetPasswordOtp;
