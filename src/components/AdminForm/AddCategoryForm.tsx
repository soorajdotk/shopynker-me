import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import SubmitButton from "../Button/SubmitButton";
import SelectContainer from "../ui/SelectContainer";
import { categoryTypes } from "@/constants/category";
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

  const onSubmit = (data: any) => {
    console.log(data);
    create({ formData: data });
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2 w-full px-2 pb-2"
    >
      <InputBox
        inputName="name"
        required
        label="Category Name"
        placeholder="Enter Category Name"
        register={register}
        errors={errors}
      />

      <SelectContainer
        label="Type"
        inputName="type"
        setValue={setValue}
        placeholder="Select a Type"
        errors={errors}
        options={categoryTypes}
      />

      <SubmitButton text="Add Category" disabled={creating} />
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default AddCategoryForm;
