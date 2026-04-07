import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { Upload } from "lucide-react";
import { SheetClose } from "../ui/sheet";
import SubmitButton from "../Button/SubmitButton";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useRef, useState } from "react";
import SubCategorySelector from "../Category/SubCategorySelector";
import { useShopProductActions } from "@/hooks/useShopProductActions";
import SingleCategorySelector from "../Category/SingleCategorySelector";
import type { ProductFormData } from "../Product/types/ProductFormData";
import { productSchema } from "../Product/validationSchema/ProductSchema";

const AddProductForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { createNew, creatingNew, createdNew } = useShopProductActions();
  const [previewFiles, setPreviewFiles] = useState<(File | null)[]>([
    null,
    null,
    null,
    null,
  ]);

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

  // const handleImageChange = (
  //   e: React.ChangeEvent<HTMLInputElement>,
  //   index: number
  // ) => {
  //   const file = e.target.files?.[0];
  //   if (!file) return;

  //   const newPreviewFiles = [...previewFiles];
  //   newPreviewFiles[index] = file;
  //   setPreviewFiles(newPreviewFiles);

  //   // Update the form value with the actual files (filter out nulls)
  //   const actualFiles = newPreviewFiles.filter(
  //     (file) => file !== null
  //   ) as File[];
  //   setValue("images", actualFiles);
  // };

  const handleImageChange = (
  e: React.ChangeEvent<HTMLInputElement>,
  index: number
) => {
  const files = e.target.files;
  if (!files) return;

  const newPreviewFiles = [...previewFiles];

  let currentIndex = index;

  for (let i = 0; i < files.length && currentIndex < 4; i++) {
    newPreviewFiles[currentIndex] = files[i];
    currentIndex++;
  }

  setPreviewFiles(newPreviewFiles);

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
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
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

      <Controller
        name="subCategoryId"
        control={control}
        defaultValue={null}
        render={({ field }) => (
          <SubCategorySelector
            label="Sub Category Type"
            inputName={field.name}
            currentValue={field.value as number | null}
            onValueChange={field.onChange}
            errors={errors}
          />
        )}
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
                multiple
                accept="image/jpeg, image/png, image/gif, image/webp"
                onChange={(e) => handleImageChange(e, index)}
              />

              <label
                htmlFor={`imageFile-${index}`}
                className={`border-2 rounded-md h-24 flex items-center justify-center cursor-pointer transition-all duration-200 ${index === 0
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
                    className={`${index === 0 ? "text-[#000000]" : "text-gray-400"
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
