import type React from "react";
import { useState } from "react";
import InputBox from "../ui/InputBox";
import { toast } from "react-toastify";
import MapSelector from "../Map/MapSelector";
import BlueButton from "../Button/BlueButton";
import ImageUpload from "./elements/ImageUpload";
import { useFormContext } from "react-hook-form";
import type { ApiCategory } from "@/types/CategoryType";
import { useNewDebounce } from "@/hooks/useNewDebounce";
import { useInfiniteQuery } from "@tanstack/react-query";
import CategorySelector from "./elements/CategorySelector";
import { getCategories } from "@/services/admin/category_api";

type ShopFormOneProps = {
  imagePreview: string | null;
  setImagePreview: React.Dispatch<React.SetStateAction<string | null>>;
};

const ShopFormOne: React.FC<ShopFormOneProps> = ({
  imagePreview,
  setImagePreview,
}) => {
  const [search, setSearch] = useState("");
  const debouncedSearch = useNewDebounce(search, 500);
  const [currentLocation, setCurrentLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const {
    watch,
    setValue,
    getValues,
    register,
    formState: { errors },
  } = useFormContext();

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
      getCategories({
        page: pageParam,
        limit: 5,
        search: debouncedSearch,
      }),
    initialPageParam: 1,

    getNextPageParam: (lastPage) => {
      if (lastPage.page * lastPage.limit < lastPage.total) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    staleTime: 5 * 60 * 1000,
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

  const handleGetCurrentLocation = () => {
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
        toast.success("Location fetched successfully");
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Unable to fetch your location. Please allow location access.");
      }
    );
  };

  const allCategories: ApiCategory[] =
    categoriesData?.pages.flatMap((page) => page.data) || [];
  const selectedCategories = watch("categories") || [];

  const handleAddCategory = (selectedId: number) => {
    const current = getValues("categories") || [];
    if (!current.includes(selectedId)) {
      const updated = [...current, selectedId];
      setValue("categories", updated, { shouldValidate: true });
    }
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

      {/* location */}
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

        <BlueButton onClick={handleGetCurrentLocation} />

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
