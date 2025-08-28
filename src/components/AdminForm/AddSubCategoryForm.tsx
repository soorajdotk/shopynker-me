import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import SelectContainer from "../ui/SelectContainer";
import { yupResolver } from "@hookform/resolvers/yup";
import { toCategoryOptions } from "@/utils/toOptions";
import { getCategories } from "@/services/admin/category_api";
import useSubCategoryActions from "@/hooks/useSubCategoryActions";
import type { SubCategoryFormType } from "./types/categoryFormType";
import { SubCategorySchema } from "./validationSchema/CategorySchema";

const AddSubCategoryForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created } = useSubCategoryActions();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<SubCategoryFormType>({
    resolver: yupResolver(SubCategorySchema),
    mode: "onChange",
  });

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    select: (res) => toCategoryOptions(res.data),
  });

  const onSubmit = (data: SubCategoryFormType) => {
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
        label="Category"
        inputName="categoryId"
        setValue={setValue}
        placeholder="Select a category"
        errors={errors}
        options={categoriesData ?? []}
      />

      <SubmitButton text="Add Category" disabled={creating} />
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default AddSubCategoryForm;
