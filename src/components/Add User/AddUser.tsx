import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import { Phone, User } from "lucide-react";
import { addUserSchema } from "./addUserSchema";
import { type addUserType } from "./addUserType";
import { yupResolver } from "@hookform/resolvers/yup";
import useCustomerActions from "@/hooks/useCustomerActions";

interface AddUserProps {
  phoneNumber?: string;
}

const AddUser = ({ phoneNumber }: AddUserProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, created, creating } = useCustomerActions();
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<addUserType>({
    resolver: yupResolver(addUserSchema),
    mode: "onChange",
  });

  // Pre-fill phone field when phoneNumber prop is provided
  useEffect(() => {
    if (phoneNumber) {
      setValue("phone", phoneNumber, { shouldValidate: true });
    }
  }, [phoneNumber, setValue]);

  const onSubmit = (data: addUserType) => {
    create(data);
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      className="flex flex-col gap-4 w-full px-2 pb-5"
      onSubmit={handleSubmit(onSubmit)}
    >
      <InputBox
        inputName="phone"
        register={register}
        errors={errors}
        placeholder="Enter phone number"
        required={false}
        icon={Phone}
      />

      <InputBox
        inputName="firstName"
        register={register}
        errors={errors}
        placeholder="Enter first name"
        required={false}
        icon={User}
      />

      <p className="text-sm">
        <span className="font-semibold">Note:</span> Customer will be added
        without login access. They can later login with phone number and OTP
        verification to set username and password
      </p>

      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>

      <button
        type="submit"
        disabled={creating}
        className="bg-[#2563EB] z-40 rounded-md flex items-center gap-2 text-[#fff]  self-center p-3 w-full justify-center select-none cursor-pointer"
      >
        <User />
        <span>{creating ? "Adding..." : "Add Customer"}</span>
      </button>
    </form>
  );
};

export default AddUser;
