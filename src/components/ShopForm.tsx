import { useState } from "react";
import type { ShopFormData } from "./Register/types/ShopFormData";
import { useNewDebounce } from "@/hooks/useNewDebounce";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { shopSchema } from "./Register/validationSchemas/shopSchema";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getCategories } from "@/services/admin/category_api";
import type { ApiCategory } from "@/types/CategoryType";
import { toast } from "react-toastify";

import RoundedImage from "./AdminForm/elements/RoundedImage";
import InputBox from "./ui/InputBox";
import CategorySelector from "./Register/elements/CategorySelector";
import SubmitButton from "./Button/SubmitButton";
import Textarea from "./ui/Textarea";
import BlueButton from "./Button/BlueButton";
import MapSelector from "./Map/MapSelector";
import ImageUpload from "./Register/elements/ImageUpload";

type Props = {
  onSubmit: (data: ShopFormData) => void;
  submitting?: boolean;
  submitText?: string;
};

const ShopForm = ({
  onSubmit,
  submitting = false,
  submitText = "Submit",
}: Props) => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useNewDebounce(search, 500);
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

  /* ---------- Categories ---------- */
  const {
    data: categoriesData,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ["categories", debouncedSearch],
    queryFn: ({ pageParam = 1 }) =>
      getCategories({ page: pageParam, limit: 5, search: debouncedSearch }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page * lastPage.limit < lastPage.total
        ? lastPage.page + 1
        : undefined,
  });

  const allCategories: ApiCategory[] =
    categoriesData?.pages.flatMap((p) => p.data) || [];

  const selectedCategories = watch("categories") || [];

  const handleAddCategory = (id: number) => {
    const current = getValues("categories") || [];
    if (!current.includes(id)) {
      setValue("categories", [...current, id], { shouldValidate: true });
    }
  };

  const removeCategory = (id: number) => {
    setValue(
      "categories",
      selectedCategories.filter((c: number) => c !== id),
      { shouldValidate: true }
    );
  };

  /* ---------- Image ---------- */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5MB");
      return;
    }

    setValue("profileImage", file, { shouldValidate: true });

    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setValue("profileImage", undefined, { shouldValidate: true });
    setImagePreview(null);
  };

  /* ---------- Location ---------- */
  const handleGetCurrentLocation = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentLocation({ latitude, longitude });
        setValue("location", `${latitude},${longitude}`, {
          shouldValidate: true,
        });
      },
      () => toast.error("Location permission denied")
    );
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      {/* Profile Image */}
      <ImageUpload
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="profileImage"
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

      <CategorySelector
        selectedCategoryIds={selectedCategories}
        onAddCategory={handleAddCategory}
        onRemoveCategory={removeCategory}
        search={search}
        setSearch={setSearch}
        isError={isError}
        errors={errors}
        allCategories={allCategories}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isLoading={isLoading}
      />

      <div className="flex flex-col gap-1 h-60">
        <label htmlFor="location">
          Select Shop Location <span className="text-red-500">*</span>
        </label>

        <MapSelector
          initialLocation={currentLocation}
          onLocationSelect={({ lat, lng }) => {
            const locationString = `${lat},${lng}`;
            setValue("location", locationString, {
              shouldValidate: true,
            });
          }}
        />

        <BlueButton onClick={handleGetCurrentLocation} />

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
        errors={errors}
        required={false}
        placeholder="https://www.facebook.com/shopname"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Instagram"
        inputName="instagram"
        register={register}
        errors={errors}
        required={false}
        placeholder="https://www.instagram.com/shopname"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Email"
        inputName="email"
        register={register}
        errors={errors}
        required={false}
        placeholder="shopemail@email.com"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Website"
        inputName="website"
        register={register}
        errors={errors}
        required={false}
        placeholder="https://example.com"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="GST Number (Optional)"
        inputName="gstNumber"
        register={register}
        errors={errors}
        required={false}
        placeholder="2A XXXX XXX XXX"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <Textarea
        label="About your shop"
        inputName="about"
        register={register}
        errors={errors}
        placeholder="Tell your customer about your shop"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <InputBox
        label="District"
        inputName="district"
        register={register}
        errors={errors}
        required={false}
        placeholder="Enter District"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="Constituency"
        inputName="constituency"
        register={register}
        errors={errors}
        required={false}
        placeholder="Enter Constituency"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <Textarea
        label="Address"
        inputName="address"
        register={register}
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

      {/* Submit */}
      <button
        disabled={submitting}
        type="submit"
        className="
            w-full
            bg-gradient-to-r
            from-blue-600
            to-indigo-600
            hover:from-blue-700
            hover:to-indigo-700
            text-white
            py-3
            rounded-xl
            text-sm
            font-semibold
            shadow-md
            hover:shadow-lg
            transition-all
            duration-200
            active:scale-[0.98]
            cursor-pointer
          "
      >
        {submitting ? "Submitting..." : "Create Account"}
      </button>
    </form>
  );
};

export default ShopForm;
