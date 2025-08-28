import { useForm } from "react-hook-form";
import { Navigate } from "react-router-dom";
import InputBox from "@/components/ui/InputBox";
import { useAuth } from "@/context/AuthContext";
import { yupResolver } from "@hookform/resolvers/yup";
import type { LoginType } from "@/components/Register/types/LoginType";
import { loginSchema } from "@/components/Register/validationSchemas/loginSchema";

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
      className="w-full justify-center items-center min-h-screen px-4 max-md:px-2 flex flex-col"
    >
      <h1 className="text-2xl font-semibold ">Login</h1>
      <div className="flex w-full flex-col gap-4">
        <InputBox
          label="Phone"
          inputName="phone"
          errors={errors}
          placeholder="XXXX XXX XXX"
          required
          register={register}
        />

        <InputBox
          label="Password"
          inputName="password"
          errors={errors}
          placeholder="*********"
          required
          register={register}
        />

        <input
          disabled={loading}
          type="submit"
          className="bg-[#000] cursor-pointer text-white rounded-3xl w-full py-2 text-center active:bg-[#070707] active:scale-95"
          value={loading ? "Loading..." : "Login"}
        />
      </div>
    </form>
  );
};

export default Login;
