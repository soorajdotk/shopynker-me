import type React from "react";
import InputBox from "../ui/InputBox";
import MapSelector from "../Map/MapSelector";
import ImageUpload from "./elements/ImageUpload";
import { useFormContext } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { getCategories } from "@/services/admin/category_api";
import type { ApiCategory } from "@/types/CategoryType";

type ShopFormOneProps = {
  imagePreview: string | null;
  setImagePreview: React.Dispatch<React.SetStateAction<string | null>>;
};

const ShopFormOne: React.FC<ShopFormOneProps> = ({
  imagePreview,
  setImagePreview,
}) => {
  const {
    watch,
    setValue,
    getValues,
    register,
    formState: { errors },
  } = useFormContext();

  const {
    data: categoriesData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(),
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        console.error("File should be less than 5MB");
        return;
      }

      setValue("profileImage", file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const selectedCategories = watch("categories") || [];

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedId = parseInt(e.target.value);
    const current = getValues("categories") || [];

    if (!current.includes(selectedId)) {
      const updated = [...current, selectedId];
      setValue("categories", updated, { shouldValidate: true });
    }

    // reset dropdown to default
    e.target.value = "";
  };

  const removeCategory = (id: number) => {
    const updated = selectedCategories.filter((catId: number) => catId !== id);
    setValue("categories", updated, { shouldValidate: true });
  };

  return (
    <div className="w-11/12 flex flex-col gap-2 max-sm:text-sm">
      {/* Profile Image */}
      <ImageUpload
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="profileImage"
      />

      {/* Shop Name */}
      <InputBox
        label="Shop Name"
        inputName="name"
        register={register}
        required
        errors={errors}
        placeholder="Shop Name"
      />

      {/* Username */}
      <InputBox
        label="Username"
        inputName="username"
        register={register}
        required
        errors={errors}
        placeholder="@yourshopname"
      />

      {/* phone */}
      <InputBox
        label="Phone Number"
        inputName="phone"
        register={register}
        required
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
      />

      {/* categories */}
      <div className="flex flex-col gap-1">
        <label htmlFor="categories" className="flex items-center text-sm gap-1">
          Shop Category<span className="text-red-500">*</span>
        </label>

        <select
          onChange={handleSelect}
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
          defaultValue=""
        >
          <option value="" disabled>
            Select your business category
          </option>
          {isError ? (
            <option value="Error">Error</option>
          ) : isLoading ? (
            <option value="Loading">Loading</option>
          ) : (
            categoriesData.data?.map((cat: ApiCategory) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))
          )}
        </select>

        {/* Show selected categories */}
        <div className="flex flex-wrap gap-2 mt-2 select-none">
          {selectedCategories.map((id: number) => {
            const cat = categoriesData.data?.find((c: any) => c.id === id);
            return (
              <div
                key={id}
                className="flex items-center bg-gray-200 px-2 py-1 rounded-full text-sm"
              >
                <span>{cat?.name}</span>
                <button
                  type="button"
                  onClick={() => removeCategory(id)}
                  className="ml-1 text-red-500 font-bold"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>

        {errors.categories && (
          <p className="text-red-500 text-sm">
            {errors.categories?.message?.toString()}
          </p>
        )}
      </div>

      {/* location */}
      <div className="flex flex-col gap-1 h-60">
        <label htmlFor="location">
          Select Shop Location <span className="text-red-500">*</span>
        </label>

        <MapSelector
          onLocationSelect={({ lat, lng }) => {
            const locationString = `${lat},${lng}`;
            setValue("location", locationString, { shouldValidate: true });
          }}
        />

        {/* Register hidden input so React Hook Form knows the value */}
        <input type="hidden" {...register("location")} />

        {errors.location && typeof errors.location.message === "string" && (
          <p className="text-red-500">{errors.location.message}</p>
        )}
      </div>
    </div>
  );
};

export default ShopFormOne;
