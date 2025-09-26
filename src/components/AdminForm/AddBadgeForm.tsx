import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import SubmitButton from "../Button/SubmitButton";
import { Upload } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SheetClose } from "../ui/sheet";
import useBadgeAction from "@/hooks/useBadgeAction";
import { badgeSchema } from "./validationSchema/BadgeSchema";

type Badge = {
  id: number;
  badgeName: string;
  criteria: string;
  icon: string | null;
};

type BadgeFormData = {
  badgeName: string;
  criteria: string;
  icon: File | null;
};

type AddBadgeFormProps = {
  defaultData?: Badge;
};

const AddBadgeForm = ({ defaultData }: AddBadgeFormProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created, update, updating, updated } =
    useBadgeAction();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    reset,
  } = useForm<BadgeFormData>({
    resolver: yupResolver(badgeSchema) as any,
    mode: "onChange",
  });

  // ✅ Fill form when editing
  useEffect(() => {
    if (defaultData) {
      reset({
        badgeName: defaultData.badgeName,
        criteria: defaultData.criteria,
        icon: null,
      });
      if (defaultData.icon) {
        setPreviewUrl(defaultData.icon);
      }
    }
  }, [defaultData, reset]);

  // ✅ Submit handler
  const onSubmit = async (data: BadgeFormData) => {
    const formData = new FormData();
    formData.append("badgeName", data.badgeName);
    formData.append("criteria", data.criteria);
    if (data.icon) formData.append("badgeIcon", data.icon);

    if (defaultData) {
      update({ id: defaultData.id, data: formData });
    } else {
      create(formData);
    }
  };

  // ✅ Handle file input
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setValue("icon", file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const removeImage = () => {
    setValue("icon", null);
    setPreviewUrl(null);
  };

  // ✅ Auto close sheet when success
  useEffect(() => {
    if (created || updated) {
      closeRef.current?.click();
      reset();
      setPreviewUrl(null);
    }
  }, [created, updated, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 p-4">
      <InputBox<BadgeFormData>
        label="Badge Name"
        type="text"
        inputName="badgeName"
        register={register}
        required
        placeholder="Enter badge name"
        errors={errors}
      />

      <Textarea<BadgeFormData>
        label="Criteria"
        inputName="criteria"
        register={register}
        required
        placeholder="Enter criteria"
        errors={errors}
      />

      {/* ✅ Badge Icon Upload with Preview */}
      <div>
        <label className="block text-sm font-medium mb-2">Icon</label>
        <input
          type="file"
          id="badgeIcon"
          hidden
          accept="image/*"
          onChange={handleImageChange}
        />

        <label
          htmlFor="badgeIcon"
          className={`border-2 rounded-md h-24 flex items-center justify-center cursor-pointer transition-all duration-200 ${
            previewUrl
              ? "border-green-400 bg-green-50"
              : "border-gray-300 bg-gray-50 hover:border-gray-400"
          }`}
        >
          {previewUrl ? (
            <div className="relative h-full w-full">
              <img
                src={previewUrl}
                alt="preview"
                className="h-full w-full object-contain rounded-md"
              />
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  removeImage();
                }}
                className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600"
              >
                ×
              </button>
            </div>
          ) : (
            <Upload className="text-gray-400" size={16} />
          )}
        </label>
        {errors.icon && (
          <p className="text-red-500 text-sm mt-1">{errors.icon.message}</p>
        )}
      </div>

      <div className="flex gap-3">
        <SubmitButton
          text={defaultData ? "Update Badge" : "Create Badge"}
          disabled={creating || updating}
        />
        <SheetClose asChild>
          <button
            ref={closeRef}
            type="button"
            className="text-[#7F7F7F] border-[#E6E6E6] border-2 px-2 text-center w-1/2 rounded-md cursor-pointer active:bg-[#E6E6E6] active:text-[#7F7F7F]"
          >
            Cancel
          </button>
        </SheetClose>
      </div>
    </form>
  );
};

export default AddBadgeForm;
