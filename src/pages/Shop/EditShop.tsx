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
import { toast } from "react-toastify";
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
    watch,
    formState: { errors },
  } = useForm<UpdateShopFormType>({
    resolver: yupResolver(updateShopSchema),
    mode: "onChange",
    defaultValues: {
      themeLayout: "modern",
      themePrimaryColor: "#3064E8",
      themeCardStyle: "rounded",
      themeFont: "poppins",
    },
  });

  const watchedLocation = useWatch({ control, name: "location" });

  useEffect(() => {
    if (data) {
      const locationString = data.location
        ? `${data.location.latitude},${data.location.longitude}`
        : null; // Change to null instead of empty string

      // const formData = {
      //   profileImage: null,
      //   name: data.name || null,
      //   username: data.username || null,
      //   location: locationString,
      //   whatsapp: extractNumberFromWhatsappUrl(data.whatsapp ?? "") || null,
      //   email: data.email || null,
      //   website: data.website || null,
      //   gstNumber: data.gstNumber || null,
      //   about: data.about || null,
      //   district: data.district || null,
      //   constituency: data.constituency || null,
      //   address: data.address || null,
      //   unit: data.unit || null,
      //   bio: data.bio || null,
      //   facebook: data.facebook || null,
      //   instagram: data.instagram || null,
      // };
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

        themeLayout: data.theme?.layout || "modern",
        themePrimaryColor: data.theme?.primaryColor || "#3064E8",
        themeCardStyle: data.theme?.cardStyle || "rounded",
        themeFont: data.theme?.font || "poppins",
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

  const onSubmit = async (data: UpdateShopFormType) => {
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

      theme: {
        layout: data.themeLayout || "modern",
        primaryColor: data.themePrimaryColor || "#3064E8",
        cardStyle: data.themeCardStyle || "rounded",
        font: data.themeFont || "poppins",
      },
    };

    if (user?.publicId) {
      localStorage.setItem(`shopTheme_${user?.publicId}`, JSON.stringify(submitData.theme));
    } else {
      localStorage.setItem("shopTheme", JSON.stringify(submitData.theme));
    }

    try {
      await editShopDetails({ shopId: user?.publicId || "", formData: submitData });
      toast.success("Shop updated successfully");
    } catch (error: any) {
      toast.error(error?.response?.data?.message || "Failed to save shop details");
    }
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
      {/* Theme Settings */}
      <div className="flex flex-col gap-3 border-t pt-4">
        <h3 className="font-semibold text-lg">Shop Theme</h3>

        {/* Layout Visual Previews */}
        <div className="flex flex-col gap-2">
          <label className="text-sm text-[#949494]">Layout Style</label>
          <div className="grid grid-cols-2 gap-3">
            {[
              { id: 'modern', label: 'Modern', icon: 'M4 4h16v4H4zm0 6h16v10H4z', activeColor: 'bg-blue-100 border-blue-500' },
              { id: 'minimal', label: 'Minimal', icon: 'M4 14h16v6H4zm0-10h16v8H4z', activeColor: 'bg-green-100 border-green-500' },
              { id: 'classic', label: 'Classic', icon: 'M4 4h16v3H4zm0 5h16v11H4z', activeColor: 'bg-amber-100 border-amber-500' },
              { id: 'elegant', label: 'Elegant', icon: 'M4 4h16v2H4zm0 4h16v2H4zm0 4h16v10H4z', activeColor: 'bg-purple-100 border-purple-500' },
            ].map((layoutOption) => (
              <div
                key={layoutOption.id}
                onClick={() => setValue("themeLayout", layoutOption.id, { shouldValidate: true })}
                className={`cursor-pointer border-2 rounded-lg p-3 flex flex-col items-center gap-2 transition-all ${watch("themeLayout") === layoutOption.id
                  ? layoutOption.activeColor
                  : 'border-gray-200 hover:border-gray-300 bg-gray-50'
                  }`}
              >
                <svg className="w-8 h-8 opacity-70" viewBox="0 0 24 24" fill="currentColor">
                  <path d={layoutOption.icon} />
                </svg>
                <span className="text-xs font-medium text-center">{layoutOption.label}</span>
              </div>
            ))}
          </div>
          {/* Hidden input to maintain form registration */}
          <input type="hidden" {...register("themeLayout")} />
        </div>

        {/* Primary Color */}
        <div className="flex flex-col gap-1">
          <label className="text-sm text-[#949494]">Primary Color</label>
          <input
            type="color"
            {...register("themePrimaryColor")}
            className="w-20 h-10 border rounded"
          />
        </div>

        {/* Card Style */}
        <div className="flex flex-col gap-1">
          <label className="text-sm text-[#949494]">Card Style</label>
          <select
            {...register("themeCardStyle")}
            className="border rounded-md p-2"
          >
            <option value="rounded">Rounded</option>
            <option value="soft">Soft</option>
            <option value="flat">Flat</option>
          </select>
        </div>

        {/* Font */}
        <div className="flex flex-col gap-1">
          <label className="text-sm text-[#949494]">Font</label>
          <select
            {...register("themeFont")}
            className="border rounded-md p-2"
          >
            <option value="poppins">Poppins</option>
            <option value="inter">Inter</option>
            <option value="roboto">Roboto</option>
          </select>
        </div>
      </div>
      <input
        type="submit"
        value={"Save"}
        className={`bg-[#285E2C] text-[var(--color-secondary)] font-medium px-4 py-2 rounded-md hover:bg-[#1E4721] text-center w-full active:bg-[#143016] active:scale-95 cursor-pointer"
      }`}
      />
    </form>
  );
};

export default EditShop;