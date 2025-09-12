import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm, useWatch } from "react-hook-form";
import MapSelector from "../Map/MapSelector";
import { useQuery } from "@tanstack/react-query";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import { useEffect, useRef, useState } from "react";
import useShopActions from "@/hooks/useShopActions";
import { yupResolver } from "@hookform/resolvers/yup";
import { getShopDetailById } from "@/services/admin/shops_api";
import { extractNumberFromWhatsappUrl } from "@/utils/formatString";
import type { UpdateShopFormType } from "../Register/types/ShopFormData";
import { updateShopSchema } from "../Register/validationSchemas/updateShopSchema";

const EditShopForm = ({ shopId }: { shopId: string }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { update, updated, updating } = useShopActions();
  const { data, isLoading, isError } = useQuery({
    queryKey: ["shop", shopId],
    queryFn: () => getShopDetailById(shopId),
  });

  const [imagePreview, setImagePreview] = useState<string | null>(null);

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

  useEffect(() => {
    if (data) {
      // Convert the location object to string format for the form
      const locationString = data.location
        ? `${data.location.latitude},${data.location.longitude}`
        : "";

      reset({
        profileImage: data.profileImage ?? null,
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
      });

      setImagePreview(data.profileImage ?? null);
    }
  }, [data, reset]);

  useEffect(() => {
    if (updated) {
      closeRef.current?.click();
    }
  }, [updated]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      console.error("File should be less than 5MB");
      return;
    }

    setValue("profileImage", file, { shouldValidate: true });

    const reader = new FileReader();
    reader.onload = () => setImagePreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setValue("profileImage", null, { shouldValidate: true });
    setImagePreview(null);
  };

  const onSubmit = (formData: UpdateShopFormType) => {
    console.log(formData, "data");
    update({ formData, shopId });
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p className="text-red-500">Failed to load shop data</p>;
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5 font-"
      style={{ scrollbarWidth: "none" }}
    >
      <RoundedImage
        isRounded={true}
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

      {/* <InputBox
        label="Phone Number"
        inputName="phone"
        register={register}
        required
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
        className="border-[#E9E9E9] bg-[#FFFFFF]"
        placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
      /> */}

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

      {/* <InputBox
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
      /> */}

      <div className="flex gap-3">
        <SubmitButton
          text="Update"
          submittingText="Updating"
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

export default EditShopForm;
