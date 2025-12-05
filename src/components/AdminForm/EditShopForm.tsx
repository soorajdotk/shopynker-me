import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import MapSelector from "../Map/MapSelector";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import useShopActions from "@/hooks/useShopActions";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNewDebounce } from "@/hooks/useNewDebounce";
import type { ApiCategory } from "@/types/CategoryType";
import { getCategories } from "@/services/admin/category_api";
import { getShopDetailById } from "@/services/admin/shops_api";
import { useQuery, useInfiniteQuery } from "@tanstack/react-query";
import { extractNumberFromWhatsappUrl } from "@/utils/formatString";
import CategorySelector from "../Register/elements/CategorySelector";
import type { UpdateShopFormType } from "../Register/types/ShopFormData";
import { updateShopSchema } from "../Register/validationSchemas/updateShopSchema";

interface EditShopFormProps {
  shopId: string;
}

const EditShopForm = ({ shopId }: EditShopFormProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [removedImage, setRemovedImage] = useState<boolean>(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Category Search State
  const [search, setSearch] = useState("");
  const debouncedSearch = useNewDebounce(search, 500);

  const { update, updated, updating } = useShopActions();

  // Fetch single shop data
  const { data, isLoading, isError } = useQuery({
    queryKey: ["shop", shopId],
    queryFn: () => getShopDetailById(shopId),
    enabled: !!shopId,
  });

  // Fetch all categories for the selector (Infinite Query)
  const {
    data: categoriesData,
    isError: isCategoriesError,
    isLoading: isCategoriesInitialLoading,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading: isCategoriesLoading,
  } = useInfiniteQuery({
    queryKey: ["categories", debouncedSearch],
    queryFn: ({ pageParam = 1 }) =>
      getCategories({
        page: pageParam,
        limit: 10,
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

  // Helper to flatten the paged data into a single array
  const allCategories: ApiCategory[] =
    categoriesData?.pages.flatMap((page) => page.data) || [];

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<UpdateShopFormType>({
    resolver: yupResolver(updateShopSchema),
    mode: "onChange",
  });

  const watchedLocation = useWatch({ control, name: "location" });

  // 1. WATCH CATEGORIES: Since your form definition has `categories?: number[] | null;`
  // but your shop API returns a single category, we'll watch the categories array,
  // but ensure our logic treats it as a single element for now.
  const watchedCategories = useWatch({ control, name: "categories" });

  // Initialize form with fetched data
  useEffect(() => {
    if (data) {
      const locationString = data.location
        ? `${data.location.latitude},${data.location.longitude}`
        : "";

      // 2. INITIALIZE CATEGORIES: Initialize `categories` as an array
      // containing the single category ID, or an empty array if none.
      const initialCategoryIds = data.category?.id ? [data.category.id] : [];

      const formData = {
        profileImage: null,
        name: data.name ?? "",
        username: data.username ?? "",
        location: locationString,
        whatsapp: extractNumberFromWhatsappUrl(data.whatsapp ?? ""),
        landmark: data.landmark ?? "",
        website: data.website ?? "",
        gstNumber: data.gstNumber ?? "",
        about: data.about ?? "",
        district: data.district ?? "",
        constituency: data.constituency ?? "",
        address: data.address ?? "",
        unit: data.unit ?? "",
        bio: data.bio ?? "",
        facebook: data.facebook ?? "",
        instagram: data.instagram ?? "",
        // Set the categories field to an array of IDs
        categories: initialCategoryIds,
      };

      reset(formData);
      setImagePreview(data.profileImage ?? null);
      setImageFile(null);
    }
  }, [data, reset]);

  // Close form when update is successful
  useEffect(() => {
    if (updated) {
      closeRef.current?.click();
    }
  }, [updated]);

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

    setValue("profileImage", file, { shouldValidate: true });
    setImageFile(file);

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setValue("profileImage", null, { shouldValidate: true });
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

  const onSubmit = (formData: UpdateShopFormType) => {
    const submitData = {
      ...formData,
      profileImage: removedImage ? null : imageFile || formData.profileImage,
    };

    update({ formData: submitData, shopId });
  };

  // 3. CATEGORY HANDLERS: Implement `onAddCategory` and `onRemoveCategory`
  // as the CategorySelector expects them for multi-select.

  const handleAddCategory = (id: number) => {
    const currentCategories = watchedCategories || [];
    // If you intend for multiple categories, use this:
    if (!currentCategories.includes(id)) {
      setValue("categories", [...currentCategories, id], {
        shouldValidate: true,
      });
    }

    // If you must enforce single select (based on your API response structure):
    // setValue("categories", [id], { shouldValidate: true });
  };

  const handleRemoveCategory = (id: number) => {
    const currentCategories = watchedCategories || [];
    const updatedCategories = currentCategories.filter((catId) => catId !== id);
    setValue("categories", updatedCategories, { shouldValidate: true });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading shop data...</p>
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
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      <RoundedImage
        // isRounded
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="profileImage"
        removeImage={handleRemoveImage}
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

      {/* 4. CATEGORY SELECTOR INTEGRATION */}
      <CategorySelector
        // Pass the watched categories array
        selectedCategoryIds={watchedCategories || []}
        onAddCategory={handleAddCategory}
        onRemoveCategory={handleRemoveCategory}
        search={search}
        setSearch={setSearch}
        isError={isCategoriesError}
        errors={errors}
        allCategories={allCategories}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
        isLoading={isCategoriesLoading || isCategoriesInitialLoading}
        // NOTE: If you need to force single selection, you must adjust the
        // handleAddCategory/handleRemoveCategory functions above and potentially
        // simplify the selector component props (or just let the handlers enforce it).
      />
      {/* The `categories` field is now controlled by the `setValue` calls in the handlers */}
      <input type="hidden" {...register("categories")} />

      {/* ... (MapSelector and other fields) ... */}

      <div className="flex flex-col gap-1 h-60">
        <label htmlFor="location">
          Select Shop Location <span className="text-red-500">*</span>
        </label>

        <MapSelector
          initialLocation={watchedLocation}
          onLocationSelect={({ lat, lng }) => {
            const locationString = `${lat},${lng}`;
            setValue("location", locationString, { shouldValidate: true });
          }}
        />

        {/* Hidden input for React Hook Form */}
        <input type="hidden" {...register("location")} />

        {errors.location && typeof errors.location.message === "string" && (
          <p className="text-red-500 text-sm">{errors.location.message}</p>
        )}
      </div>

      {/* ... (All other InputBox and Textarea components) ... */}

      <InputBox
        label="landmark"
        inputName="landmark"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter a Landmark"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      />

      <InputBox
        label="WhatsApp"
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
        label="About Your Shop"
        inputName="about"
        register={register}
        required={false}
        errors={errors}
        placeholder="Tell your customers about your shop"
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

      <div className="flex gap-3 mt-4">
        <SubmitButton
          text="Update"
          submittingText="Updating..."
          disabled={updating}
        />
        <SheetClose asChild>
          <button
            ref={closeRef}
            type="button"
            className="text-[#7F7F7F] border-[#E6E6E6] border-2 px-2 text-center w-1/2 rounded-md cursor-pointer hover:bg-[#F5F5F5] active:bg-[#E6E6E6] transition-colors"
          >
            Cancel
          </button>
        </SheetClose>
      </div>
    </form>
  );
};

export default EditShopForm;
