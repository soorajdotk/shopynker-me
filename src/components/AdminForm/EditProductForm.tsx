import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { Controller, useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import useProductActions from "@/hooks/useProductActions";
import { getProductById } from "@/services/admin/products_api";
import { type updateProductType } from "./types/productFormType";
import SubCategorySelector from "../Category/SubCategorySelector";
import SingleCategorySelector from "../Category/SingleCategorySelector";
import { updateProductSchema } from "./validationSchema/updateProductSchema";
import RoundedImage from "./elements/RoundedImage";

const EditProductForm = ({ productId }: { productId: number }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [removedImage, setRemovedImage] = useState<boolean>(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const { update, updating, updated } = useProductActions();
  const { data, isLoading, isError } = useQuery({
    queryFn: () => getProductById(productId as number),
    queryKey: ["productDetails"],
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

  // ... (handleImageChange and handleRemoveImage functions) ...

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      console.error("File should be less than 5MB");
      return;
    }

    if (!file.type.startsWith("image/")) {
      console.error("Please select a valid image file");
      return;
    }

    setValue("image", file, { shouldValidate: true });
    setImageFile(file);

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setValue("image", null, { shouldValidate: true });
    setImagePreview(null);
    setImageFile(null);
    setRemovedImage(true);

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const onSubmit = (formData: updateProductType) => {
    const submitData = {
      ...formData,
      image: removedImage ? null : imageFile || data.image,
    };

    update({ formData: submitData, productId });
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

      setImagePreview(data.image ?? null);
      setImageFile(null);
      setRemovedImage(false);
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
        <RoundedImage
          // isRounded
          register={register}
          errors={errors}
          onChange={handleImageChange}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          inputName="image"
          removeImage={handleRemoveImage}
        />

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
