import { useEffect, useState } from "react";
import apiClient from "@/lib/apiClient";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import InputBox from "@/components/ui/InputBox";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { UpdateType } from "@/components/Register/types/UpdateType";
import { UpdateSchema } from "@/components/Register/validationSchemas/UpdateSchema";
import { toast } from "react-toastify";
import EditProfileSkeleton from "@/components/Skeleton/EditProfileSkeleton";
import ImageUpload from "@/components/Register/elements/ImageUpload";


const EditProfile = () => {
  const navigate = useNavigate();

  // Image preview state
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  // Setup React Hook Form
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<UpdateType>({
    resolver: yupResolver(UpdateSchema),
    mode: "onChange",
  });

  // Fetch user data
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => {
      const res = await apiClient.get("/users/me");
      return res.data.data;
    },
  });

  // Prefill form fields
  useEffect(() => {
    if (data) {
      const fields: (keyof UpdateType)[] = [
        "firstName",
        "lastName",
        "username",
        "email",
        "phone",
      ];

      fields.forEach((field) => setValue(field, data[field] ?? ""));

      if (data.profileImage) setImagePreview(data.profileImage);
    }
  }, [data, setValue]);

  // Handle image change (with validation enabled)
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image must be less than 5MB");
        return;
      }

      // IMPORTANT FIX: force validation + enable Save button
      setValue("profileImage", file, {
        shouldValidate: true,
        shouldDirty: true,
        shouldTouch: true,
      });

      const reader = new FileReader();
      reader.onload = () => setImagePreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  // Update mutation using FormData
  const updateMutation = useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: FormData }) => {
      const res = await apiClient.put(`/users/${id}`, payload, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return res.data;
    },
    onSuccess: (responseData) => {
      toast.success(responseData.message || "Profile updated successfully!");
      navigate("/profile");
    },
    onError: (error: { response: { data: { message: string } } }) => {
      toast.error(
        error.response?.data?.message ||
          "Something went wrong updating your profile."
      );
    },
  });

  // Submit handler
  const onSubmit = async (formData: UpdateType) => {
    if (!data?.publicId) {
      toast.error("User ID not found.");
      return;
    }

    const fd = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        fd.append(key, value);
      }
    });

    updateMutation.mutate({
      id: data.publicId,
      payload: fd,
    });
  };

  // Loading/Error UI
  if (isLoading) return <EditProfileSkeleton />;
  if (isError)
    return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <section className="p-5 overflow-x-scroll flex flex-col gap-5 w-full h-screen">
      {/* Header */}
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => navigate("/profile")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9] cursor-pointer hover:bg-gray-200 transition"
        />
        <h2 className="text-xl font-semibold">Edit Profile</h2>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col items-center gap-3 py-2 px-4 max-sm:px-2 relative"
      >
        {/* PROFILE IMAGE UPLOAD */}
        <ImageUpload
          register={register}
          errors={errors}
          onChange={handleImageChange}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          inputName="profileImage"
        />

        {/* Fields */}
        <InputBox
          label="First Name"
          inputName="firstName"
          register={register}
          required
          errors={errors}
          placeholder="Enter First Name"
        />
        <InputBox
          label="Last Name"
          inputName="lastName"
          register={register}
          required={false}
          errors={errors}
          placeholder="Enter Last Name"
        />
        <InputBox
          label="Username"
          inputName="username"
          register={register}
          required
          errors={errors}
          placeholder="Enter Username"
        />
        <InputBox
          label="Phone Number"
          inputName="phone"
          register={register}
          required
          errors={errors}
          placeholder="XXXX XXX XXX"
        />
        <InputBox
          label="Email"
          inputName="email"
          register={register}
          required={false}
          errors={errors}
          placeholder="Enter Email"
        />

        {/* Submit */}
        <div className="px-5 w-screen pt-5">
          <button
            type="submit"
            disabled={updateMutation.isPending || !isValid}
            className="bg-black text-white p-3 rounded-3xl w-full hover:bg-[#000000e1] 
              disabled:bg-black/40 disabled:cursor-not-allowed transition"
          >
            {updateMutation.isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default EditProfile;
