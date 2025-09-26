import { useForm } from "react-hook-form";
import { Link, Navigate } from "react-router-dom";
import InputBox from "@/components/ui/InputBox";
import { useAuth } from "@/context/AuthContext";
import { yupResolver } from "@hookform/resolvers/yup";
import type { LoginType } from "@/components/Register/types/LoginType";
import { loginSchema } from "@/components/Register/validationSchemas/loginSchema";
import {
  asterisk_icon,
  shopynker_logo,
  shopynker_name,
} from "@/constants/IconExport";

const Login = () => {
  const { login, loading, user } = useAuth();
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
      onSubmit={handleSubmit(onSubmit)}
      className="w-full justify-center items-center min-h-screen flex flex-col bg-[#F9F9F9] relative overflow-hidden max-sm:justify-end"
    >
      <h1
        className="text-transparent absolute -top-36 -left-60 text-center text-nowrap w-full font-bold max-sm:text-[250px] text-[300px] "
        style={{ WebkitTextStroke: "1px #DCDCDC" }}
      >
        Shopynker
      </h1>
      <h1
        className="text-transparent absolute top-45 left-20 text-center text-nowrap w-full font-bold max-sm:text-[250px] text-[300px] "
        style={{ WebkitTextStroke: "1px #DCDCDC" }}
      >
        Shopynker
      </h1>
      <h1
        className="text-transparent absolute top-110 left-40 text-center text-nowrap w-full font-bold max-sm:text-[250px] text-[300px] "
        style={{ WebkitTextStroke: "1px #DCDCDC" }}
      >
        Shopynker
      </h1>
      <div className="flex items-center flex-col p-10 -mt-32 z-20">
        <img src={shopynker_logo} alt="shopynker logo" className="w-20" />
        <img src={shopynker_name} alt="shopynker name" className="w-60" />
      </div>
      <img
        src={asterisk_icon}
        alt="asterisk"
        className="absolute translate-0 left-[31%] top-[27%] z-10 max-sm:hidden"
      />

      <div className="flex w-96 max-sm:w-full bg-white p-10 rounded-2xl flex-col gap-4 z-20 max-sm:p-5 justify-center items-center">
        <h1 className="text-4xl w-full text-center font-medium max-sm:text-2xl">Login</h1>
        <InputBox
          label="Phone"
          inputName="phone"
          errors={errors}
          placeholder="XXXX XXX XXX"
          required={false}
          register={register}
          placeholderText="placeholder:text-[#BDBDBD] "
          className="bg-[#F8F8F8] border-none"
        />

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

        <input
          disabled={loading}
          type="submit"
          className="bg-[#014075] cursor-pointer text-[#F9F9F9] rounded-xl w-full py-2 hover:bg-[#023a68] text-center active:bg-[#00294a] active:scale-95"
          value={loading ? "Loading..." : "Login"}
        />
        <div className="flex gap-2 items-center justify-center border border-[#E6ECF2] w-11/12" />

        <Link
          to={"/login-with-OTP"}
          className={
            "text-[#014075] text-center text-sm border-[#014075] border rounded-xl py-2 w-full font-semibold max-sm:mb-12"
          }
        >
          Login with OTP
        </Link>

        <div className="flex gap-2 items-center justify-center border border-[#E6ECF2] w-11/12" />

        <Link
          to={"/register"}
          className={
            "text-[#014075] text-center text-sm border-[#014075] border rounded-xl py-2 w-full font-semibold max-sm:mb-12"
          }
        >
          Register
        </Link>
      </div>
    </form>
  );
};

export default Login;
