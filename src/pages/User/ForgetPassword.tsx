import {
  asterisk_icon,
  shopynker_logo,
  shopynker_name,
} from "@/constants/IconExport";
import { toast } from "react-toastify";
import { forgetPasswordRequestOTP } from "@/lib/auth";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

// Yup validation schema
const schema = yup.object({
  phone: yup
    .string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
});

type FormValues = yup.InferType<typeof schema>;

const ForgetPassword = () => {
  const navigate = useNavigate();

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onChange", // Revalidate as user types
  });

  // React Query mutation for OTP
  const { mutate: requestOtp, isPending } = useMutation({
    mutationFn: forgetPasswordRequestOTP,
    onSuccess: (res, variables) => {
      toast.success(res.message || "OTP sent successfully!");
      navigate("/verify-reset-otp", {
        state: { phone: variables.phone },
      });
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const message =
        (Array.isArray(error?.response?.data?.message)
          ? error.response.data.message[0] 
          : error?.response?.data?.message) ||
        error?.message ||
        "Failed to send OTP";

      toast.error(message);
    },
  });

  // Submit handler
  const onSubmit = (data: FormValues) => {
    requestOtp(data);
  };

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
          Forget Password
        </h1>

        {/* Phone Input */}
        <div className="w-full">
          <input
            type="tel"
            maxLength={10}
            placeholder="Enter Phone Number"
            className={`w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 ${
              errors.phone
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
            }`}
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1 text-center">
              {errors.phone.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isValid || isPending}
          className={`rounded-xl w-full py-2 text-[#F9F9F9] text-center transition-all duration-150 ${
            !isValid || isPending
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-[#014075] hover:bg-[#023a68] active:bg-[#00294a] active:scale-95"
          }`}
        >
          {isPending ? "Loading..." : "Get OTP"}
        </button>

        <div className="flex flex-row gap-2 text-[0.7rem]">
          <span>Remember your password?</span>
          <Link to={"/login" } className="font-semibold hover:underline">Login</Link>
        </div>
      </div>
    </form>
  );
};

export default ForgetPassword;
