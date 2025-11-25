import {
  asterisk_icon,
  shopynker_logo,
  shopynker_name,
} from "@/constants/IconExport";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { changePassword } from "@/lib/auth";

// ✅ Yup schema for new password validation
const schema = yup.object({
  newPassword: yup
    .string()
    .required("New password is required")
    .min(6, "Password must be at least 6 characters long"),
  confirmPassword: yup
    .string()
    .required("Please confirm your password")
    .oneOf([yup.ref("newPassword")], "Passwords do not match"),
});

type FormValues = yup.InferType<typeof schema>;

const ResetPassword = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { resetToken } = location.state || {};

  // React Hook Form setup
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  // React Query mutation for password reset
  const { mutate: resetPassword, isPending } = useMutation({
    mutationFn: changePassword,
    onSuccess: (res) => {
      toast.success(res.message || "Password changed successfully!");
      navigate("/login");
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onError: (error: any) => {
      const message =
        (Array.isArray(error.response?.data?.message)
          ? error.response?.data?.message[0]
          : error.response?.data?.message) ||
        error.message ||
        "Failed to send OTP";

      toast.error(message);
    },
  });

  // Submit handler
  const onSubmit = (data: FormValues) => {
    if (!resetToken) {
      toast.error("Missing reset token. Please try again.");
      navigate("/forgot-password");
      return;
    }
    resetPassword({ resetToken, newPassword: data.newPassword });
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

      {/* Reset Password Box */}
      <div className="flex w-96 max-sm:w-full bg-white p-10 rounded-t-2xl md:rounded-2xl flex-col gap-4 z-20 max-sm:p-5 justify-center items-center">
        <h1 className="text-3xl w-full text-center font-medium max-sm:text-2xl">
          Reset Password
        </h1>

        {/* New Password */}
        <div className="w-full">
          <input
            type="password"
            placeholder="Enter new password"
            {...register("newPassword")}
            className={`w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 ${
              errors.newPassword
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
            }`}
          />
          {errors.newPassword && (
            <p className="text-red-500 text-sm mt-1 text-center">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div className="w-full">
          <input
            type="password"
            placeholder="Confirm new password"
            {...register("confirmPassword")}
            className={`w-full border rounded-lg p-2 text-center focus:outline-none focus:ring-2 ${
              errors.confirmPassword
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:ring-blue-500"
            }`}
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1 text-center">
              {errors.confirmPassword.message}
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
          {isPending ? "Saving..." : "Reset Password"}
        </button>
      </div>
    </form>
  );
};

export default ResetPassword;
