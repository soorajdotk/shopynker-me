import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useEffect, useRef } from "react";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import { Controller, useForm } from "react-hook-form";
import type { ApiSubCategory } from "@/types/CategoryType";
import useSubCategoryActions from "@/hooks/useSubCategoryActions";
import type { SubCategoryFormType } from "./types/categoryFormType";
import { SubCategorySchema } from "./validationSchema/CategorySchema";
import SingleCategorySelector from "../Category/SingleCategorySelector";

const EditSubCategoryForm = ({
  subCategory,
}: {
  subCategory: ApiSubCategory;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { update, updated, updating } = useSubCategoryActions();
  const {
    control,
    reset,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SubCategoryFormType>({
    resolver: yupResolver(SubCategorySchema),
    mode: "onChange",
  });

  useEffect(() => {
    if (subCategory) {
      const formData = {
        name: subCategory.name || "",
        categoryId: subCategory.categoryId,
      };
      reset(formData);
    }
  }, [subCategory, reset]);

  const onSubmit = (data: SubCategoryFormType) => {
    update({ subCategoryId: subCategory.id, formData: data });
  };

  useEffect(() => {
    if (updated) closeRef.current?.click();
  }, [updated]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 w-full px-2 pb-2"
    >
      <InputBox
        inputName="name"
        required
        label="Category Name"
        placeholder="Enter Category Name"
        register={register}
        errors={errors}
      />

      <Controller
        name="categoryId"
        control={control}
        defaultValue={null}
        render={({ field }) => (
          <SingleCategorySelector
            label="Category Type"
            inputName={field.name}
            currentValue={field.value as number | null}
            onValueChange={field.onChange}
            errors={errors}
          />
        )}
      />

      <div className="flex gap-3">
        <SubmitButton
          text="Update Category"
          submittingText="Updating..."
          disabled={updating}
        />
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

export default EditSubCategoryForm;
