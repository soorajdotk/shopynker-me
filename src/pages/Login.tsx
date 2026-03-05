import { useForm } from "react-hook-form";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";

import InputBox from "@/components/ui/InputBox";
import { useAuth } from "@/context/AuthContext";

import type { LoginType } from "@/components/Register/types/LoginType";
import { loginSchema } from "@/components/Register/validationSchemas/loginSchema";
import { asterisk_icon, shopynker_logo } from "@/constants/IconExport";

const Login = () => {
  const { login, loading, user } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: yupResolver(loginSchema),
    mode: "onChange",
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  const onSubmit = (formData: LoginType) => {
    login(formData);
  };

  // 🔐 Redirect if already logged in
  if (user && !loading) {
    return (
      <Navigate
        to={
          user.role === "admin"
            ? "/admin"
            : user.role === "shop"
              ? "/shop"
              : "/"
        }
        replace
      />
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#014075] overflow-hidden px-4"
    >
      {/* 🔹 Background text */}
      <div className="absolute inset-0 pointer-events-none">
        <h1
          className="text-transparent absolute -top-36 -left-60 font-bold text-[300px] max-sm:text-[200px]"
          style={{ WebkitTextStroke: "1px #DCDCDC" }}
        >
          Shopynker
        </h1>

        <h1
          className="text-transparent absolute top-40 left-20 font-bold text-[300px] max-sm:text-[200px]"
          style={{ WebkitTextStroke: "1px #DCDCDC" }}
        >
          Shopynker
        </h1>

        <h1
          className="text-transparent absolute top-[28rem] left-40 font-bold text-[300px] max-sm:text-[200px]"
          style={{ WebkitTextStroke: "1px #DCDCDC" }}
        >
          Shopynker
        </h1>
      </div>

      <div onClick={() => navigate('/')} className="hover:cursor-pointer">
        <img src={shopynker_logo} alt="shopynker logo" className="w-36 mb-2" />
      </div>

      {/* 🔹 Login card */}
      <div className="relative z-20 w-full max-w-md bg-white rounded-2xl p-6 flex flex-col gap-4 items-center shadow-xl">
        <Link
          to="/"
          className="absolute right-5 top-5 text-xs text-gray-500 hover:underline"
        >
          Skip
        </Link>

        {/* Asterisk Icon */}
        <img
          src={asterisk_icon}
          alt="asterisk"
          className="absolute size-20 -top-10 -left-10"
        />

        <h1 className="text-3xl font-medium text-center">Login</h1>
        <InputBox
          label="Phone"
          inputName="phone"
          errors={errors}
          placeholder="XXXX XXX XXX"
          required={false}
          register={register}
          placeholderText="placeholder:text-[#BDBDBD] "
          className="bg-[#F8F8F8] border-none"
        />{" "}
        <InputBox
          label="Password"
          inputName="password"
          errors={errors}
          placeholder="*********"
          required={false}
          register={register}
          placeholderText="placeholder:text-[#BDBDBD]"
          className="bg-[#F8F8F8] border-none"
        />
        <Link
          to="/forget-password"
          className="w-full text-right text-sm underline hover:text-gray-700"
        >
          Forget password
        </Link>
        <input
          disabled={loading}
          type="submit"
          value={loading ? "Loading..." : "Login"}
          className="w-full bg-[var(--color-primary)] text-[var(--color-secondary)] font-medium rounded-xl py-2 cursor-pointer hover:bg-[#1E4721] active:bg-[#143016] active:scale-95 transition"
        />
        <div className="relative flex items-center justify-center w-11/12 my-2 border border-[#E6ECF2]">
          <span className="absolute bg-white px-3 text-sm">or</span>
        </div>
        <Link
          to="/login-with-OTP"
          className="w-full text-center text-sm font-semibold border border-[var(--color-primary)] text-[var(--color-primary)] rounded-xl py-2 hover:bg-[var(--color-primary)] hover:text-white transition"
        >
          Login with OTP
        </Link>
        <div className="flex gap-2 text-xs">
          <span>Don't have an account?</span>
          <Link to="/register" className="font-semibold hover:underline">
            Register
          </Link>
        </div>
      </div>
    </form>
  );
};

export default Login;
