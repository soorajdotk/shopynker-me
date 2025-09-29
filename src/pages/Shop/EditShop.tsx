import {
  globe_icon,
  facebook_icon,
  whatsapp_icon,
  instagram_icon,
} from "@/constants/IconExport";
import { ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import { useForm, useWatch } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import MapSelector from "@/components/Map/MapSelector";
import EditImage from "@/components/ShopEdit/EditImage";
import EditableField from "@/components/ShopEdit/EditableField";
import { extractNumberFromWhatsappUrl } from "@/utils/formatString";
import EditableTextarea from "@/components/ShopEdit/EditableTextarea";
import { editShopDetails, getShopDetailById } from "@/services/admin/shops_api";
import type { UpdateShopFormType } from "@/components/Register/types/ShopFormData";
import { updateShopSchema } from "@/components/Register/validationSchemas/updateShopSchema";

const EditShop = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["shop", user?.publicId],
    queryFn: () => getShopDetailById(user?.publicId || ""),
    enabled: !!user?.publicId,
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

  useEffect(() => {
    if (data) {
      const locationString = data.location
        ? `${data.location.latitude},${data.location.longitude}`
        : null; // Change to null instead of empty string

      const formData = {
        profileImage: null,
        name: data.name || null,
        username: data.username || null,
        location: locationString,
        whatsapp: extractNumberFromWhatsappUrl(data.whatsapp ?? "") || null,
        email: data.email || null,
        website: data.website || null,
        gstNumber: data.gstNumber || null,
        about: data.about || null,
        district: data.district || null,
        constituency: data.constituency || null,
        address: data.address || null,
        unit: data.unit || null,
        bio: data.bio || null,
        facebook: data.facebook || null,
        instagram: data.instagram || null,
      };

      reset(formData);
      setImagePreview(data.profileImage ?? null);
      setImageFile(null);
    }
  }, [data, reset]);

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
    if (!file.type.startsWith("image/")) {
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

    const fileInput = document.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  const onSubmit = (data: UpdateShopFormType) => {
    // Process the data to ensure proper null handling
    const submitData: UpdateShopFormType = {
      profileImage: imageFile || null,
      name: data.name === "" ? null : data.name,
      username: data.username === "" ? null : data.username,
      phone: data.phone === "" ? null : data.phone,
      location: data.location === "" ? null : data.location,
      whatsapp: data.whatsapp === "" ? null : data.whatsapp,
      // email: data.email === "" ? null : data.email,
      landmark: data.landmark === "" ? null : data.landmark,
      website: data.website === "" ? null : data.website,
      gstNumber: data.gstNumber === "" ? null : data.gstNumber,
      about: data.about === "" ? null : data.about,
      district: data.district === "" ? null : data.district,
      constituency: data.constituency === "" ? null : data.constituency,
      address: data.address === "" ? null : data.address,
      unit: data.unit === "" ? null : data.unit,
      bio: data.bio === "" ? null : data.bio,
      facebook: data.facebook === "" ? null : data.facebook,
      instagram: data.instagram === "" ? null : data.instagram,
      iframe: data.iframe === "" ? null : data.iframe,
    };

    console.log("submitData:", submitData);
    editShopDetails({ shopId: user?.publicId || "", formData: submitData });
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
      className="flex flex-col gap-3 p-4 justify-between h-full pb-5 mb-10 w-full"
    >
      <div className="relative flex items-center py-2 w-full">
        <ChevronLeft
          onClick={() => navigate("/shop")}
          className="absolute left-2 p-2 size-8 rounded-full bg-[#F9F9F9] cursor-pointer hover:bg-gray-200 active:bg-gray-300"
        />
        <h2 className="text-xl w-full text-center font-semibold">Edit Shop</h2>
      </div>

      <div className="flex items-end gap-3">
        <EditImage
          register={register}
          errors={errors}
          onChange={handleImageChange}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          inputName="profileImage"
          removeImage={handleRemoveImage}
        />

        <EditableField
          label="Shop Name"
          inputName="name"
          control={control}
          register={register}
          errors={errors}
          placeholder="Shop Name"
        />
      </div>

      <EditableField
        label="Shop Username"
        inputName="username"
        control={control}
        register={register}
        errors={errors}
        placeholder="Shop Username"
      />

      <EditableField
        label="Landmark"
        inputName="landmark"
        control={control}
        register={register}
        errors={errors}
        placeholder="Near hospital, market, etc."
      />

      <EditableTextarea
        label="About Shop"
        inputName="about"
        control={control}
        register={register}
        errors={errors}
        placeholder="About Shop"
      />

      <EditableField
        label="Shop Whatsapp"
        inputName="whatsapp"
        control={control}
        register={register}
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
        icon={whatsapp_icon}
      />

      {/* <EditableField
        label="Shop Email"
        inputName="email"
        control={control}
        register={register}
        errors={errors}
        placeholder="Shop Email"
        icon={mail_icon}
        iconWidth="w-6"
      /> */}

      <EditableField
        label="Shop Website"
        inputName="website"
        control={control}
        register={register}
        errors={errors}
        placeholder="Shop Website"
        icon={globe_icon}
        iconWidth="w-5"
      />

      <EditableField
        label="Facebook"
        inputName="facebook"
        control={control}
        register={register}
        errors={errors}
        placeholder="Facebook"
        icon={facebook_icon}
        iconWidth="w-6"
      />

      <EditableField
        label="Instagram"
        inputName="instagram"
        control={control}
        register={register}
        errors={errors}
        placeholder="Instagram"
        icon={instagram_icon}
        iconWidth="w-6"
      />

      <EditableField
        label="GST Number"
        inputName="gstNumber"
        control={control}
        register={register}
        errors={errors}
        placeholder="GST Number"
      />

      <EditableField
        label="District"
        inputName="district"
        control={control}
        register={register}
        errors={errors}
        placeholder="District"
      />

      <EditableField
        label="Constituency"
        inputName="constituency"
        control={control}
        register={register}
        errors={errors}
        placeholder="Constituency"
      />

      <EditableTextarea
        label="Address"
        inputName="address"
        control={control}
        register={register}
        errors={errors}
        placeholder="Address"
      />

      <EditableTextarea
        label="Bio"
        inputName="bio"
        control={control}
        register={register}
        errors={errors}
        placeholder="Bio"
      />

      <div className="flex flex-col gap-1 h-60">
        <label htmlFor="location" className="text-sm text-[#949494]">
          Select Shop Location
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

      <input
        type="submit"
        value={"Save"}
        className={`bg-[#014075] text-[#F9F9F9] px-4 py-2 rounded-md hover:bg-[#023a68] text-center w-full active:bg-[#00294a] active:scale-95 cursor-pointer"
      }`}
      />
    </form>
  );
};

export default EditShop;
