import Textarea from "../ui/Textarea";
import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import MapSelector from "../Map/MapSelector";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import useShopActions from "@/hooks/useShopActions";
import { yupResolver } from "@hookform/resolvers/yup";
import type { ApiCategory } from "@/types/CategoryType";
import React, { useEffect, useRef, useState } from "react";
import { getCategories } from "@/services/admin/category_api";
import type { ShopFormData } from "../Register/types/ShopFormData";
import { shopSchema } from "../Register/validationSchemas/shopSchema";
import RoundedImage from "./elements/RoundedImage";
import { toast } from "react-toastify";

const AddShopForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, created, creating } = useShopActions();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const {
    watch,
    register,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<ShopFormData>({
    resolver: yupResolver(shopSchema),
    mode: "onChange",
  });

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

    e.target.value = "";
  };

  const removeCategory = (id: number) => {
    const updated = selectedCategories.filter((catId: number) => catId !== id);
    setValue("categories", updated, { shouldValidate: true });
  };

  const handleRemoveImage = () => {
    setValue("profileImage", null);
    setImagePreview(null);
  };

  const handleGetCurrentLocation = () => {
    console.log("Getting current location");
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentLocation({ latitude, longitude }); // update map
        setValue("location", `${latitude},${longitude}`, {
          shouldValidate: true,
        });
        console.log("Current location:", latitude, longitude);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Unable to fetch your location. Please allow location access.");
      }
    );
  };

  const onSubmit = (data: ShopFormData) => {
    console.log(data);
    create({ formData: data });
  };

  useEffect(() => {
    if (created) {
      closeRef.current?.click();
    }
  }, [created]);
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5 font-"
      style={{ scrollbarWidth: "none" }}
    >
      <RoundedImage
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="profileImage"
        removeImage={handleRemoveImage}
        isRounded={true}
      />

      <InputBox
        label="Shop Name"
        inputName="name"
        register={register}
        required
        errors={errors}
        placeholder="Shop Name"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Username"
        inputName="username"
        register={register}
        required
        errors={errors}
        placeholder="@yourshopname"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Phone Number"
        inputName="phone"
        register={register}
        required
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      {/* categories */}
      <div className="flex flex-col gap-1">
        <label htmlFor="categories" className="flex items-center text-sm gap-1">
          Shop Category<span className="text-red-500">*</span>
        </label>

        <select
          onChange={handleSelect}
          className="border py-2 px-3 border-[#E9E9E9] bg-[#FFFFFF] rounded text-sm"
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

      <div className="flex flex-col gap-1 h-60">
        <label htmlFor="location">
          Select Shop Location <span className="text-red-500">*</span>
        </label>

        <MapSelector
          initialLocation={currentLocation}
          onLocationSelect={({ lat, lng }) => {
            const locationString = `${lat},${lng}`;
            setValue("location", locationString, { shouldValidate: true });
          }}
        />

        <button
          type="button"
          className="bg-[#044982] mt-4 cursor-pointer active:bg-[#00294a] hover:bg-[#023a68] active:scale-95 rounded-md px-3 py-2 text-white"
          onClick={handleGetCurrentLocation}
        >
          Get My Current Location
        </button>

        {/* Register hidden input so React Hook Form knows the value */}
        <input type="hidden" {...register("location")} />

        {errors.location && typeof errors.location.message === "string" && (
          <p className="text-red-500">{errors.location.message}</p>
        )}
      </div>

      <InputBox
        label="Whatsapp"
        inputName="whatsapp"
        register={register}
        required={false}
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Facebook"
        inputName="facebook"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://www.facebook.com/shopname"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Instagram"
        inputName="instagram"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://www.instagram.com/shopname"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Email"
        inputName="email"
        register={register}
        required={false}
        errors={errors}
        placeholder="shopemail@email.com"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Website"
        inputName="website"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://example.com"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="GST Number (Optional)"
        inputName="gstNumber"
        register={register}
        required={false}
        errors={errors}
        placeholder="2A XXXX XXX XXX"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <Textarea
        label="About your shop"
        inputName="about"
        register={register}
        required={false}
        errors={errors}
        placeholder="Tell your customer about your shop"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <InputBox
        label="District"
        inputName="district"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter District"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Constituency"
        inputName="constituency"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Constituency"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <Textarea
        label="Address"
        inputName="address"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Address"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <InputBox
        label="Password"
        inputName="password"
        register={register}
        required
        errors={errors}
        placeholder="Enter Password"
        type="password"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Confirm Password"
        inputName="confirmPassword"
        register={register}
        required
        errors={errors}
        placeholder="Confirm Password"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <div className="flex gap-3">
        <SubmitButton text="Add Shop" disabled={creating} />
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

export default AddShopForm;
