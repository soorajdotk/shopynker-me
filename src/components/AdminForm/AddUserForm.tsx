import InputBox from "../ui/InputBox";
import { useForm } from "react-hook-form";
import { SheetClose } from "../ui/sheet";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import useUserActions from "@/hooks/useUserActions";
import { useRef, useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import type { UserFormData } from "@/context/userAuthType";
import { userSchema } from "./validationSchema/userSchema";

const AddUserForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { create, creating, created } = useUserActions();

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: yupResolver(userSchema),
    mode: "onChange",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setValue("profileImage", file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setValue("profileImage", null);
    setImagePreview(null);
  };

  const onSubmit = (data: UserFormData) => {
    create({ formData: data });
  };

  useEffect(() => {
    if (created) {
      closeRef.current?.click();
    }
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-[calc(100vh-80px)] overflow-y-auto pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex flex-col gap-3">
        <RoundedImage
          isRounded={true}
          errors={errors}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          inputName="profileImage"
          onChange={handleImageChange}
          register={register}
          removeImage={handleRemoveImage}
        />

        <InputBox<UserFormData>
          label="First Name"
          type="text"
          inputName="firstName"
          register={register}
          required
          placeholder="First Name"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <InputBox<UserFormData>
          label="Last Name"
          type="text"
          inputName="lastName"
          register={register}
          required={false}
          placeholder="Last Name"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <InputBox<UserFormData>
          label="Email"
          type="email"
          inputName="email"
          register={register}
          required
          placeholder="Email"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <InputBox<UserFormData>
          label="Username"
          type="text"
          inputName="username"
          register={register}
          required
          placeholder="Username"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <InputBox<UserFormData>
          label="Password"
          type="password"
          inputName="password"
          register={register}
          required
          placeholder="Password"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <InputBox<UserFormData>
          label="Phone"
          type="text"
          inputName="phone"
          register={register}
          required
          placeholder="Phone"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />
      </div>

      <div className="flex gap-3 mt-4">
        <SubmitButton text="Add User" disabled={creating} />
        <SheetClose asChild>
          <button
            ref={closeRef}
            className="text-[#7F7F7F] border-[#E6E6E6] border-2 px-2 text-center w-1/2 rounded-md cursor-pointer active:bg-[#E6E6E6] active:text-[#7F7F7F]"
          >
            Cancel
          </button>
        </SheetClose>
      </div>
    </form>
  );
};

export default AddUserForm;
