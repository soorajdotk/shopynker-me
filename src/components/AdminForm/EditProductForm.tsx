import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import useProductActions from "@/hooks/useProductActions";
import SubCategorySelector from "../Category/SubCategorySelector";
import SingleCategorySelector from "../Category/SingleCategorySelector";
import { updateProductSchema } from "./validationSchema/updateProductSchema";
import { Upload } from "lucide-react";
import type { updateProductType } from "./types/productFormType";
import { getProductById } from "@/services/admin/proudcts_api";

type PreviewItem = File | string | null;

const EditProductForm = ({ productId }: { productId: number }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  const [previewFiles, setPreviewFiles] = useState<PreviewItem[]>([
    null,
    null,
    null,
    null,
  ]);

  const { update, updating, updated } = useProductActions();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["productDetails", productId],
    queryFn: () => getProductById(productId),
  });

  const {
    reset,
    setValue,
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<updateProductType>({
    resolver: yupResolver(updateProductSchema),
    mode: "onChange",
  });

  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const updated = [...previewFiles];
    updated[index] = file;
    setPreviewFiles(updated);

    const filesOnly = updated.filter(
      (item): item is File => item instanceof File
    );

    setValue("images", filesOnly, { shouldValidate: true });
  };

  const removeImage = (index: number) => {
    const updated = [...previewFiles];
    updated[index] = null;
    setPreviewFiles(updated);

    const filesOnly = updated.filter(
      (item): item is File => item instanceof File
    );

    setValue("images", filesOnly.length ? filesOnly : undefined, {
      shouldValidate: true,
    });
  };

  const onSubmit = (formData: updateProductType) => {
    update({
      productId,
      formData: {
        ...formData,
        images:
          formData.images && formData.images.length > 0
            ? formData.images
            : undefined,
      },
    });
  };

  useEffect(() => {
    if (!data) return;

    reset({
      name: data.name,
      price: data.price,
      description: data.description,
      categoryId: data.category?.id ?? null,
      subCategoryId: data.subCategory?.id ?? null,
      stock: data.stock ?? null,
      offerPrice: data.offerPrice ?? null,
    });

    const images: PreviewItem[] = Array(4).fill(null);
    data.images?.forEach((url: string, index: number) => {
      if (index < 4) images[index] = url;
    });

    setPreviewFiles(images);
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
        <p className="text-red-500">Failed to load product data</p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 p-4 h-full justify-between overflow-y-scroll"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex flex-col gap-4">
        <InputBox
          label="Product Name"
          inputName="name"
          register={register}
          errors={errors}
          placeholder="Product name"
          required={false}
        />

        <InputBox
          label="Price"
          inputName="price"
          type="number"
          register={register}
          errors={errors}
          placeholder="Enter price"
          required
        />

        <Textarea
          label="Description"
          inputName="description"
          register={register}
          required={false}
          errors={errors}
          placeholder="About the product"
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

        {/* Images */}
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
                        src={
                          typeof file === "string"
                            ? file
                            : URL.createObjectURL(file)
                        }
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
      </div>

      <div className="flex gap-3">
        <SubmitButton
          text="Update Product"
          submittingText="Updating..."
          disabled={updating}
        />

        <SheetClose asChild>
          <button
            ref={closeRef}
            type="button"
            className="border px-3 w-1/2 rounded-md"
          >
            Cancel
          </button>
        </SheetClose>
      </div>
    </form>
  );
};

export default EditProductForm;
