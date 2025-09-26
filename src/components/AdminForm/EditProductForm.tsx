import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import SelectContainer from "../ui/SelectContainer";
import { yupResolver } from "@hookform/resolvers/yup";
import useProductActions from "@/hooks/useProductActions";
import { getProductById } from "@/services/admin/proudcts_api";
import { type updateProductType } from "./types/productFormType";
import { toCategoryOptions, toSubCategoryOptions } from "@/utils/toOptions";
import { updateProductSchema } from "./validationSchema/updateProductSchema";
import { getCategories, getSubCategories } from "@/services/admin/category_api";

const EditProductForm = ({ productId }: { productId: number }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { update, updating, updated } = useProductActions();
  const { data, isLoading, isError } = useQuery({
    queryFn: () => getProductById(productId as number),
    queryKey: ["productDetails"],
  });

  console.log(data);

  const { data: categoriesData } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
    select: (res) => toCategoryOptions(res.data),
  });

  const { data: subCategoriesData } = useQuery({
    queryKey: ["subCategories"],
    queryFn: getSubCategories,
    select: (res) => toSubCategoryOptions(res.data),
  });

  const {
    reset,
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<updateProductType>({
    resolver: yupResolver(updateProductSchema),
    mode: "onChange",
  });

  const onSubmit = (data: updateProductType) => {
    console.log(data);
    update({ formData: data, productId });
  };

  useEffect(() => {
    if (data) {
      const formData = {
        name: data.name,
        price: data.price,
        description: data.description,
        categoryId: data.categoryId,
        subCategoryId: data.subCategoryId,
        stock: data.stock,
        offerPrice: data.offerPrice,
      };
      reset(formData);
    }
  }, [data, reset]);

  useEffect(() => {
    if (updated) {
      closeRef.current?.click();
    }
  }, [updated]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-red-500">Failed to load shop data</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 h-full justify-between overflow-y-scroll pb-5 font-"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex flex-col gap-3">
        <InputBox
          label="Product Name"
          inputName="name"
          register={register}
          errors={errors}
          required={false}
          placeholder="Product Name"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <InputBox
          label="Price"
          inputName="price"
          type="number"
          register={register}
          required
          errors={errors}
          placeholder="Enter price"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <Textarea
          label="Description"
          inputName="description"
          register={register}
          required={false}
          errors={errors}
          placeholder="About the product"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />

        <SelectContainer
          label="Category"
          inputName="categoryId"
          required={false}
          errors={errors}
          control={control}
          options={categoriesData || []}
          placeholder="Select Category"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />

        <SelectContainer
          label="Sub-Category"
          inputName="subCategoryId"
          required={false}
          errors={errors}
          control={control}
          options={subCategoriesData || []}
          placeholder="Select Sub-Category"
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />
      </div>

      <div className="flex gap-3">
        <SubmitButton
          text="Add Product"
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

export default EditProductForm;
