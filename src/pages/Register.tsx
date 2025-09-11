import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import InputBox from "@/components/ui/InputBox";
import { yupResolver } from "@hookform/resolvers/yup";
import { registerUser } from "@/services/public/public_api";
import type { RegisterType } from "@/components/Register/types/RegisterType";
import { registerSchema } from "@/components/Register/validationSchemas/registerSchema";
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

      <InputBox
        label="First Name"
        inputName="firstName"
        register={register}
        required
        errors={errors}
        placeholder="Enter First Name"
      />

      <InputBox
        label="Last Name"
        inputName="lastName"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Last Name"
      />

      <InputBox
        label="Username"
        inputName="username"
        register={register}
        required
        errors={errors}
        placeholder="Enter Username"
      />

      <InputBox
        label="Phone Number"
        inputName="phone"
        register={register}
        required
        errors={errors}
        placeholder="XXXX XXX XXX"
      />

      <InputBox
        label="Email"
        inputName="email"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Email"
      />

      <InputBox
        label="Password"
        inputName="password"
        register={register}
        required
        errors={errors}
        placeholder="Enter Password"
        type="password"
      />

      <InputBox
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
