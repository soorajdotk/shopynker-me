import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import MapSelector from "../Map/MapSelector";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import useShopActions from "@/hooks/useShopActions";
import { yupResolver } from "@hookform/resolvers/yup";
import { getShopDetailById } from "@/services/admin/shops_api";
import { extractNumberFromWhatsappUrl } from "@/utils/formatString";
import type { UpdateShopFormType } from "../Register/types/ShopFormData";
import { updateShopSchema } from "../Register/validationSchemas/updateShopSchema";

interface EditShopFormProps {
  shopId: string;
}

const EditShopForm = ({ shopId }: EditShopFormProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const { update, updated, updating } = useShopActions();
  
  const { data, isLoading, isError } = useQuery({
    queryKey: ["shop", shopId],
    queryFn: () => getShopDetailById(shopId),
    enabled: !!shopId,
  });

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

  // Initialize form with fetched data
  useEffect(() => {
    if (data) {
      const locationString = data.location
        ? `${data.location.latitude},${data.location.longitude}`
        : "";

      const formData = {
        profileImage: null, // Always start with null for file input
        name: data.name ?? "",
        username: data.username ?? "",
        location: locationString,
        whatsapp: extractNumberFromWhatsappUrl(data.whatsapp ?? ""),
        email: data.email ?? "",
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
      };

      reset(formData);
      
      // Set image preview from existing data
      setImagePreview(data.profileImage ?? null);
      setImageFile(null); // Reset file state
    }
  }, [data, reset]);

  // Close form when update is successful
  useEffect(() => {
    if (updated) {
      closeRef.current?.click();
    }
  }, [updated]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      console.error("File should be less than 5MB");
      // You might want to show a user-friendly error message here
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      console.error("Please select a valid image file");
      return;
    }

    // Update form value and local state
    setValue("profileImage", file, { shouldValidate: true });
    setImageFile(file);

    // Create preview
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
    
    // Reset file input
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const onSubmit = (formData: UpdateShopFormType) => {
    console.log("Form data:", formData);
    console.log("Image file:", imageFile);
    
    // Ensure the image file is included in the form data
    const submitData = {
      ...formData,
      profileImage: imageFile || formData.profileImage,
    };
    
    update({ formData: submitData, shopId });
  };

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

  if (!data) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>No shop data found</p>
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
        isRounded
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