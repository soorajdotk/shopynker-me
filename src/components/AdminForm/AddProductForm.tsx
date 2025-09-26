import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { Upload } from "lucide-react";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import SelectContainer from "../ui/SelectContainer";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useRef, useState } from "react";
import { useShopProductActions } from "@/hooks/useShopProductActions";
import { toCategoryOptions, toSubCategoryOptions } from "@/utils/toOptions";
import { getCategories, getSubCategories } from "@/services/admin/category_api";
import type { ProductFormData } from "../Product/types/ProductFormData";
import { productSchema } from "../Product/validationSchema/ProductSchema";
import SubmitButton from "../Button/SubmitButton";

const AddProductForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { createNew, creatingNew, createdNew } = useShopProductActions();
  const [previewFiles, setPreviewFiles] = useState<(File | null)[]>([
    null,
    null,
    null,
    null,
  ]);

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
    control,
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProductFormData>({
    resolver: yupResolver(productSchema),
    mode: "onChange",
  });

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const newPreviewFiles = [...previewFiles];
    newPreviewFiles[index] = file;
    setPreviewFiles(newPreviewFiles);

    // Update the form value with the actual files (filter out nulls)
    const actualFiles = newPreviewFiles.filter(
      (file) => file !== null
    ) as File[];
    setValue("images", actualFiles);
  };

  const removeImage = (index: number) => {
    const newPreviewFiles = [...previewFiles];
    newPreviewFiles[index] = null;
    setPreviewFiles(newPreviewFiles);

    // Update the form value
    const actualFiles = newPreviewFiles.filter(
      (file) => file !== null
    ) as File[];
    setValue("images", actualFiles);
  };

  const onSubmit = async (data: ProductFormData) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("categoryId", String(data.categoryId));
    if (data.subCategoryId)
      formData.append("subCategoryId", String(data.subCategoryId));
    if (data.stock) formData.append("stock", String(data.stock));
    if (data.description) formData.append("description", data.description);
    formData.append("price", String(data.price));
    if (data.offerPrice) formData.append("offerPrice", String(data.offerPrice));
    data.images?.forEach((file) => {
      formData.append("images[]", file);
    });

    createNew(formData);
  };

  useEffect(() => {
    if (createdNew) {
      closeRef.current?.click();
    }
  }, [createdNew]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5 font-"
      style={{ scrollbarWidth: "none" }}
    >
      <InputBox<ProductFormData>
        label="Product Name"
        type="text"
        inputName="name"
        register={register}
        required={true}
        placeholder="Name"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <SelectContainer<ProductFormData>
        label="Category"
        inputName="categoryId"
        control={control}
        required
        placeholder="Select a category"
        errors={errors}
        options={categoriesData ?? []}
        className="border-[#E9E9E9] bg-[#FFFFFF] placeholder:font-normal"
      />

      <SelectContainer<ProductFormData>
        label="Sub Category"
        inputName="subCategoryId"
        control={control}
        placeholder="Select a sub category"
        errors={errors}
        options={subCategoriesData ?? []}
        className="border-[#E9E9E9] bg-[#FFFFFF] placeholder:font-normal"
      />

      <InputBox<ProductFormData>
        label="Price"
        type="number"
        inputName="price"
        register={register}
        required={true}
        placeholder="Price"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox<ProductFormData>
        label="Offer Price"
        type="number"
        inputName="offerPrice"
        register={register}
        required={false}
        placeholder="Offer Price"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox<ProductFormData>
        label="Stock"
        type="number"
        inputName="stock"
        register={register}
        required={false}
        placeholder="Stock"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <Textarea<ProductFormData>
        label="Description"
        inputName="description"
        register={register}
        required={false}
        placeholder="Describe your product"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <div className="my-2">
        <label className="block text-sm font-medium mb-2">
          Product Images (Max 4)
        </label>
        <div className="grid grid-cols-4 gap-2">
          {previewFiles.map((file, index) => (
            <div key={index} className="relative">
              <input
                type="file"
                id={`imageFile-${index}`}
                hidden
                accept="image/jpeg, image/png, image/gif, image/webp"
                onChange={(e) => handleImageChange(e, index)}
              />

              <label
                htmlFor={`imageFile-${index}`}
                className={`border-2 rounded-md h-24 flex items-center justify-center cursor-pointer transition-all duration-200 ${
                  index === 0
                    ? "border-[#000000] bg-blue-50" // Active state for first image
                    : file
                    ? "border-green-400 bg-green-50" // Uploaded state
                    : "border-gray-300 bg-gray-50 hover:border-gray-400" // Inactive state
                }`}
              >
                {file ? (
                  <div className="relative h-full w-full">
                    <img
                      src={URL.createObjectURL(file)}
                      alt={`preview-${index}`}
                      className="h-full w-full object-cover rounded-md"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        removeImage(index);
                      }}
                      className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
                    >
                      ×
                    </button>
                  </div>
                ) : (
                  <Upload
                    className={`${
                      index === 0 ? "text-[#000000]" : "text-gray-400"
                    }`}
                    size={16}
                  />
                )}
              </label>
            </div>
          ))}
        </div>
        {errors.images && (
          <p className="text-red-500 text-sm mt-1">{errors.images.message}</p>
        )}
      </div>

      <div className="flex gap-3">
        <SubmitButton text="Add Product" disabled={creatingNew} />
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

export default AddProductForm;
