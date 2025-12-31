import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";

import { useAuth } from "@/context/AuthContext";
import InputBox from "@/components/ui/InputBox";
import ImageUpload from "@/components/Register/elements/ImageUpload";
import { registerUser } from "@/services/public/public_api";

import type { RegisterType } from "@/components/Register/types/RegisterType";
import { registerSchema } from "@/components/Register/validationSchemas/registerSchema";

const UserPartRegistration = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterType>({
    resolver: yupResolver(registerSchema),
    mode: "onChange",
  });

  /* Redirect if already logged in */
  useEffect(() => {
    if (user) navigate("/");
  }, [user, navigate]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      console.error("File must be under 5MB");
      return;
    }

    setValue("profileImage", file);

    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onSubmit = async (formData: RegisterType) => {
    const res = await registerUser(formData);
    if (res === 201) navigate("/login");
  };

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>
      {/* Profile Image */}
      <ImageUpload
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="profileImage"
      />

      {/* Inputs Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <InputBox
          label="First Name"
          inputName="firstName"
          register={register}
          required
          errors={errors}
          placeholder="John"
        />

        <InputBox
          label="Last Name"
          inputName="lastName"
          register={register}
          required={false}
          errors={errors}
          placeholder="Doe"
        />

        <InputBox
          label="Username"
          inputName="username"
          register={register}
          required
          errors={errors}
          placeholder="john_doe"
        />

        <InputBox
          label="Phone Number"
          inputName="phone"
          register={register}
          required
          errors={errors}
          placeholder="+1 234 567 890"
        />

        {/* Full width fields */}
        <div className="lg:col-span-2">
          <InputBox
            label="Email"
            inputName="email"
            register={register}
            required={false}
            errors={errors}
            placeholder="you@example.com"
          />
        </div>

        <div className="lg:col-span-2">
          <InputBox
            label="Password"
            inputName="password"
            register={register}
            required
            errors={errors}
            placeholder="••••••••"
            type="password"
          />
        </div>

        <div className="lg:col-span-2">
          <InputBox
            label="Confirm Password"
            inputName="confirmPassword"
            register={register}
            required
            errors={errors}
            placeholder="••••••••"
            type="password"
          />
        </div>
      </div>

      {/* Submit */}
      <button
        disabled={!isValid}
        type="submit"
        className="
            w-full
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            hover:from-blue-700
            hover:to-indigo-700
            text-white
            py-3
            rounded-xl
            text-sm
            font-semibold
            shadow-md
            hover:shadow-lg
            transition-all
            duration-200
            active:scale-[0.98]
            cursor-pointer
          "
      >
        {isValid ? "Submitting..." : "Create Account"}
      </button>
    </form>
  );
};

export default UserPartRegistration;
