import { Upload } from "lucide-react";
import { useFormContext } from "react-hook-form";
import MapSelector from "../Map/MapSelector";
import type React from "react";
import { categoryOptions } from "@/constants/category";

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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        console.error("File is too large");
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
      <div className="flex flex-col gap-1 justify-center w-full items-center">
        <label
          htmlFor="profileImage"
          className={`cursor-pointer flex items-center flex-col justify-center w-36 h-36 text-sm rounded-full ${
            !imagePreview && "border-2 border-dashed"
          }`}
        >
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-full object-cover rounded-full"
            />
          ) : (
            <>
              <Upload />
              <span className="text-[13px]">Click to upload</span>
              <span className="text-[#0000004D] text-[12px]">
                PNG, JPG up to 2MB
              </span>
            </>
          )}
        </label>
        <input
          type="file"
          id="profileImage"
          accept="image/png, image/jpeg"
          className="hidden"
          {...register("profileImage")}
          onChange={handleImageChange}
        />

        {errors.profileImage && (
          <p className="text-red-500">
            {errors.profileImage?.message?.toString()}
          </p>
        )}
      </div>

      {/* Shop Name */}
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="flex items-center text-sm gap-1">
          Shop Name<span className="text-red-500">*</span>
        </label>

        <input
          {...register("name")}
          placeholder="Shop Name"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.name && (
          <p className="text-red-500">{errors.name?.message?.toString()}</p>
        )}
      </div>

      {/* Username */}
      <div className="flex flex-col gap-1">
        <label htmlFor="username" className="flex items-center text-sm gap-1">
          Username<span className="text-red-500">*</span>
        </label>

        <input
          {...register("username")}
          placeholder="@yourshopname"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.name && (
          <p className="text-red-500">{errors.username?.message?.toString()}</p>
        )}
      </div>

      {/* phone */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Phone Number<span className="text-red-500">*</span>
        </label>

        <input
          {...register("phone")}
          placeholder="+91 XXXX XXX XXX"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.username && (
          <p className="text-red-500">{errors.phone?.message?.toString()}</p>
        )}
      </div>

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
          {categoryOptions.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* Show selected categories */}
        <div className="flex flex-wrap gap-2 mt-2">
          {selectedCategories.map((id: number) => {
            const cat = categoryOptions.find((c) => c.id === id);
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
