import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import SubmitButton from "../Button/SubmitButton";
import SelectContainer from "../ui/SelectContainer";
import { categoryTypes } from "@/constants/dropDown";
import { yupResolver } from "@hookform/resolvers/yup";
import useCategoryActions from "@/hooks/useCategoryActions";
import type { CategoryFormType } from "./types/categoryFormType";
import { CategorySchema } from "./validationSchema/CategorySchema";

const AddCategoryForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created } = useCategoryActions();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormType>({
    resolver: yupResolver(CategorySchema),
    mode: "onChange",
  });

  const onSubmit = (data: CategoryFormType) => {
    create({ formData: data });
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-2 justify-between h-full overflow-y-scroll pb-5 font-"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex flex-col gap-3">
        <InputBox
          inputName="name"
          required
          label="Category Name"
          placeholder="Enter Category Name"
          register={register}
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <SelectContainer
          label="Type"
          inputName="type"
          setValue={setValue}
          placeholder="Select a Type"
          errors={errors}
          options={categoryTypes}
          className="border-[#E9E9E9] bg-[#FFFFFF] placeholder:font-normal"
        />
      </div>

      <div className="flex gap-3">
        <SubmitButton text="Add Category" disabled={creating} />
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

export default AddCategoryForm;
