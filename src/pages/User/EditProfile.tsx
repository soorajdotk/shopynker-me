import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import apiClient from "@/lib/apiClient";
import { useMutation, useQuery } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import InputBox from "@/components/ui/InputBox";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import type { RegisterType } from "@/components/Register/types/RegisterType";
import { registerSchema } from "@/components/Register/validationSchemas/registerSchema";
import type { UpdateType } from "@/components/Register/types/UpdateType";
import { UpdateSchema } from "@/components/Register/validationSchemas/UpdateSchema";
import { toast } from "react-toastify";
import EditProfileSkeleton from "@/components/Skeleton/EditProfileSkeleton";

const EditProfile = () => {
  const navigate = useNavigate();

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateType>({
    resolver: yupResolver(UpdateSchema),
    mode: "onChange",
  });

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["user-profile"],
    queryFn: async () => {
      const res = await apiClient.get("/users/me");
      return res.data.data;
    },
  });

  useEffect(() => {
    if (data) {
      setValue("firstName", data.firstName || "");
      setValue("lastName", data.lastName || "");
      setValue("username", data.username || "");
      setValue("email", data.email || "");
      setValue("phone", data.phone || "");
    }
  }, [data, setValue]);

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: UpdateType }) => {
      const res = await apiClient.put(`/users/${id}`, data);
      return res.data;
    },
    onSuccess: (data) => {
      toast.success(data.message ||"Profile updated successfully!");
      navigate("/profile");
    },
    onError: (error) => {
      console.error(error);
      toast.error(data.message ||"Something went wrong!");
    },
  });

  const onSubmit = async (formData: UpdateType) => {
    updateMutation.mutate({ id: data.publicId, data: formData });
  };

  if (isLoading) return <EditProfileSkeleton />
  if (isError) return <p>Error: {error.message}</p>;

  return (
    <section className="p-5 overflow-hidden flex flex-col gap-5 w-full h-screen">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => navigate("/profile")}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]"
        />
        <h2 className="text-xl font-semibold">Edit Profile</h2>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col items-center gap-3 py-2 px-4 max-sm:px-2"
      >
        <div className="flex justify-center items-center w-full">
          <div className="h-25 w-25 bg-blue-700 rounded-full"></div>
        </div>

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
          required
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
          required
          errors={errors}
          placeholder="Enter Email"
        />

        <div className="px-5 absolute bottom-0 left-0 w-screen pb-5">
          <button
            type="submit"
            disabled={updateMutation.isPending}
            className="bg-black text-white p-3 rounded-3xl w-full hover:bg-[#000000e1]"
          >
            {updateMutation.isPending ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </section>
  );
};

export default EditProfile;
