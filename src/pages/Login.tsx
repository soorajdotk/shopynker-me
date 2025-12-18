import { useForm } from "react-hook-form";
import { Link, Navigate } from "react-router-dom";
import InputBox from "@/components/ui/InputBox";
import { useAuth } from "@/context/AuthContext";
import { yupResolver } from "@hookform/resolvers/yup";
import type { LoginType } from "@/components/Register/types/LoginType";
import { loginSchema } from "@/components/Register/validationSchemas/loginSchema";
import { asterisk_icon, shopynker_logo } from "@/constants/IconExport";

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
      className="w-full justify-center items-center min-h-screen flex flex-col bg-[#014075] relative overflow-hidden max-sm:justify-end"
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
        <img src={shopynker_logo} alt="shopynker logo" className="w-35" />
      </div>
      <img
        src={asterisk_icon}
        alt="asterisk"
        className="absolute translate-0 left-[31%] top-[27%] z-10 max-sm:hidden"
      />

      <div className="relative flex w-full md:w-96 bg-white p-10 rounded-t-2xl md:rounded-2xl flex-col gap-4 z-20 max-sm:p-5 justify-center items-center">
        <Link to='/' className="absolute right-5 top-5 text-[13px] text-gray-500">Skip</Link>
        <h1 className="text-4xl w-full text-center font-medium max-sm:text-2xl">
          Login
        </h1>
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
        <Link to="/forget-password" className="text-black text-right w-full underline text-sm mb-3 hover:text-gray-700">Forget password</Link>
        <input
          disabled={loading}
          type="submit"
          className="bg-[#014075] cursor-pointer text-[#F9F9F9] rounded-xl w-full py-2 hover:bg-[#023a68] text-center active:bg-[#00294a] active:scale-95"
          value={loading ? "Loading..." : "Login"}
        />
        <div className="relative flex gap-2 items-center justify-center border border-[#E6ECF2] w-11/12 my-3">
          <span className="absolute bg-white px-3">or</span>
        </div>

        <Link
          to={"/login-with-OTP"}
          className={
            "text-[#014075] text-center text-sm border-[#014075] border rounded-xl py-2 w-full font-semibold "
          }
        >
          Login with OTP
        </Link>

        <div className="flex flex-row gap-2 text-[0.7rem]">
          <span>Don't have an account?</span>
          <Link to={"/register" } className="font-semibold hover:underline">Register</Link>
        </div>
      </div>
    </form>
  );
};

export default Login;
