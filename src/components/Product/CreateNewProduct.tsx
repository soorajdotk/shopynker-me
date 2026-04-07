import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { Upload } from "lucide-react";
import { SheetClose } from "../ui/sheet";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useRef, useState } from "react";
import type { ProductFormData } from "./types/ProductFormData";
import { productSchema } from "./validationSchema/ProductSchema";
import SubCategorySelector from "../Category/SubCategorySelector";
import { useShopProductActions } from "@/hooks/useShopProductActions";
import SingleCategorySelector from "../Category/SingleCategorySelector";

const AddNewProduct = ({ isStandalone = false }: { isStandalone?: boolean }) => {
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
      className={`flex flex-col gap-2 p-2 ${!isStandalone ? "max-h-[80vh] overflow-y-auto" : ""}`}
    >
      <InputBox<ProductFormData>
        label="Product Name"
        type="text"
        inputName="name"
        register={register}
        required={true}
        placeholder="Name"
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
      />

      <InputBox<ProductFormData>
        label="Offer Price"
        type="number"
        inputName="offerPrice"
        register={register}
        required={false}
        placeholder="Offer Price"
        errors={errors}
      />

      <InputBox<ProductFormData>
        label="Stock"
        type="number"
        inputName="stock"
        register={register}
        required={false}
        placeholder="Stock"
        errors={errors}
      />

      <Textarea<ProductFormData>
        label="Description"
        inputName="description"
        register={register}
        required={false}
        placeholder="Describe your product"
        errors={errors}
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

      {!isStandalone ? (
        <SheetClose asChild>
          <button ref={closeRef} className="hidden" />
        </SheetClose>
      ) : (
        <button ref={closeRef} className="hidden" />
      )}

      <input
        type="submit"
        disabled={creatingNew}
        value={`${creatingNew ? "Adding..." : "Add Product"}`}
        className="bg-[#2563EB] rounded-md flex items-center gap-2 text-[#fff] p-3 justify-center my-2 select-none cursor-pointer"
      />
    </form>
  );
};

export default AddNewProduct;
