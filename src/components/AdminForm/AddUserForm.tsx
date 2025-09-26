import React, { useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { SheetClose } from "../ui/sheet";
import InputBox from "../ui/InputBox";
import SubmitButton from "../Button/SubmitButton";
import * as yup from "yup";
import useUserActions from "@/hooks/useUserActions";

// --------------------
// Validation Schema
// --------------------
const userSchema = yup.object().shape({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  username: yup.string().required("Username is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  phone: yup.string().required("Phone number is required"),
});

// --------------------
// Form Data Type
// --------------------
type UserFormData = {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  phone: string;
};

// --------------------
// Component
// --------------------
const AddUserForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created } = useUserActions();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: yupResolver(userSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: UserFormData) => {
    const formData = new FormData();
    formData.append("firstName", data.firstName);
    formData.append("lastName", data.lastName);
    formData.append("email", data.email);
    formData.append("username", data.username);
    formData.append("password", data.password);
    formData.append("phone", data.phone);

    create(formData);
  };

  // ✅ Close sheet only when mutation succeeds
  useEffect(() => {
    if (created) {
      closeRef.current?.click();
    }
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      <InputBox<UserFormData>
        label="First Name"
        type="text"
        inputName="firstName"
        register={register}
        required
        placeholder="First Name"
        errors={errors}
      />

      <InputBox<UserFormData>
        label="Last Name"
        type="text"
        inputName="lastName"
        register={register}
        required
        placeholder="Last Name"
        errors={errors}
      />

      <InputBox<UserFormData>
        label="Email"
        type="email"
        inputName="email"
        register={register}
        required
        placeholder="Email"
        errors={errors}
      />

      <InputBox<UserFormData>
        label="Username"
        type="text"
        inputName="username"
        register={register}
        required
        placeholder="Username"
        errors={errors}
      />

      <InputBox<UserFormData>
        label="Password"
        type="password"
        inputName="password"
        register={register}
        required
        placeholder="Password"
        errors={errors}
      />

      <InputBox<UserFormData>
        label="Phone"
        type="text"
        inputName="phone"
        register={register}
        required
        placeholder="Phone"
        errors={errors}
      />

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
