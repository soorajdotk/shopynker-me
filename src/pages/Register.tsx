import { useState } from "react";
import Input from "@/components/ui/Input";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerUser } from "@/services/public/public_api";
import type { RegisterType } from "@/components/Register/types/RegisterType";
import { registerSchema } from "@/components/Register/validationSchemas/registerSchema";
import { useAuth } from "@/context/AuthContext";
import ImageUpload from "@/components/Register/elements/ImageUpload";

const Register = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterType>({
    resolver: yupResolver(registerSchema),
    mode: "onChange",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        console.error("File should be less than 5MB");
        return;
      }

      setValue("profileImage", file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = async (formData: RegisterType) => {
    const res = await registerUser(formData);
    if (res === 201) navigate("/login");
  };

  if (user) navigate("/");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-3 py-2 px-4 max-sm:px-2"
    >
      <h1 className="text-2xl font-semibold pt-4 py-3">
        Shopynker Registration
      </h1>

      <ImageUpload
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="profileImage"
      />

      <Input
        label="First Name"
        inputName="firstName"
        register={register}
        required
        errors={errors}
        placeholder="Enter First Name"
      />

      <Input
        label="Last Name"
        inputName="lastName"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Last Name"
      />

      <Input
        label="Username"
        inputName="username"
        register={register}
        required
        errors={errors}
        placeholder="Enter Username"
      />

      <Input
        label="Phone Number"
        inputName="phone"
        register={register}
        required
        errors={errors}
        placeholder="XXXX XXX XXX"
      />

      <Input
        label="Email"
        inputName="email"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Email"
      />

      <Input
        label="Password"
        inputName="password"
        register={register}
        required
        errors={errors}
        placeholder="Enter Password"
        type="password"
      />

      <Input
        label="Confirm Password"
        inputName="confirmPassword"
        register={register}
        required
        errors={errors}
        placeholder="Confirm Password"
      />

      <button
        type="submit"
        className="text-white w-full my-2 bg-[#2563EB] py-2 px-4 rounded-md text-sm cursor-pointer select-none"
      >
        Complete Registration
      </button>
    </form>
  );
};

export default Register;
