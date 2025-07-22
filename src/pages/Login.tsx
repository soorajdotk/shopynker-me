import type { LoginType } from "@/components/Register/types/LoginType";
import { loginSchema } from "@/components/Register/validationSchemas/loginSchema";
import Input from "@/components/ui/Input";
import { login } from "@/lib/auth";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";

const Login = () => {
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

  

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full justify-center items-center min-h-screen px-4 max-md:px-2 flex flex-col"
    >
      <h1 className="text-2xl font-semibold ">Login</h1>
      <div className="flex w-full flex-col gap-4">
        <Input
          label="Phone"
          inputName="phone"
          errors={errors}
          placeholder="XXXX XXX XXX"
          required
          register={register}
        />

        <Input
          label="Password"
          inputName="password"
          errors={errors}
          placeholder="*********"
          required
          register={register}
        />

        <input
          type="submit"
          className="bg-[#000] cursor-pointer text-white rounded-3xl w-full py-2 text-center active:bg-[#070707] active:scale-95"
          value={"Login"}
        />
      </div>
    </form>
  );
};

export default Login;
