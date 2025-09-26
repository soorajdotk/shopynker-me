import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { Upload } from "lucide-react";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useRef, useState } from "react";
import SubmitButton from "../Button/SubmitButton";
import { luckyDrawSchema } from "./validationSchema/luckyDrawSchema";
import type { SubmitHandler } from "react-hook-form";
import type { LuckyDrawFormData } from "../Product/types/ProductFormData";
import useLuckyDrawAction from "@/hooks/useLuckyDrawAction";

type LuckyDraw = {
  id: number;
  title: string;
  description: string;
  coverImage: { fileName: string } | null;
  coverImageId: string | null;
  startAt: string;
  endAt: string;
  createdBy: number;
  created_at: string;
  winner: string | null;
  winnerId: number | null;
};

type AddRewardFormProps = {
  defaultData?: LuckyDraw;
};

const AddRewardForm = ({ defaultData }: AddRewardFormProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created, update, updated } = useLuckyDrawAction();
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LuckyDrawFormData>({
    resolver: yupResolver(luckyDrawSchema) as any,
    mode: "onChange",
  });

  // Populate form when editing
  useEffect(() => {
    if (defaultData) {
      reset({
        title: defaultData.title,
        description: defaultData.description || "",
        startAt: defaultData.startAt.slice(0, 16), // datetime-local
        endAt: defaultData.endAt.slice(0, 16),
      });

      if (defaultData.coverImage) {
        setPreviewUrl(defaultData.coverImage.fileName);
        setPreviewFile(null);
      } else {
        setPreviewUrl(null);
        setPreviewFile(null);
      }
    } else {
      // Reset form when adding a new reward
      reset({
        title: "",
        description: "",
        startAt: "",
        endAt: "",
      });
      setPreviewUrl(null);
      setPreviewFile(null);
    }
  }, [defaultData, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreviewFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setValue("coverImage", file);
  };

  const removeImage = () => {
    setPreviewFile(null);
    setPreviewUrl(null);
    setValue("coverImage", null);
  };

  const onSubmit: SubmitHandler<LuckyDrawFormData> = async (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    if (data.description) formData.append("description", data.description);
    formData.append("startAt", data.startAt);
    formData.append("endAt", data.endAt);
    if (data.coverImage) formData.append("coverImage", data.coverImage);

    if (defaultData) {
      // update existing reward
      update({ id: defaultData.id, data: formData });
    } else {
      // create new reward
      create(formData);
    }
  };

  // Close sheet on create or update
  useEffect(() => {
    if (created || updated) {
      closeRef.current?.click();
      reset();
      setPreviewFile(null);
      setPreviewUrl(null);
    }
  }, [created, updated, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      <InputBox<LuckyDrawFormData>
        label="Reward Title"
        type="text"
        inputName="title"
        register={register}
        required
        placeholder="Enter reward title"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <Textarea<LuckyDrawFormData>
        label="Description"
        inputName="description"
        register={register}
        required={false}
        placeholder="Describe the reward"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <InputBox<LuckyDrawFormData>
        label="Start Date"
        type="datetime-local"
        inputName="startAt"
        register={register}
        required
        placeholder="Select start date"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <InputBox<LuckyDrawFormData>
        label="End Date"
        type="datetime-local"
        inputName="endAt"
        register={register}
        required
        placeholder="Select end date"
        errors={errors}
        className="border-[#E9E9E9] bg-[#FFFFFF]"
      />

      <div className="my-2">
        <label className="block text-sm font-medium mb-2">Cover Image</label>
        <input
          type="file"
          id="coverImage"
          hidden
          accept="image/jpeg, image/png, image/gif, image/webp"
          onChange={handleImageChange}
        />

        <label
          htmlFor="coverImage"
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
                className="h-full w-full object-cover rounded-md"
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
        {errors.coverImage && (
          <p className="text-red-500 text-sm mt-1">
            {errors.coverImage.message}
          </p>
        )}
      </div>

      <div className="flex gap-3">
        <SubmitButton
          text={defaultData ? "Update Reward" : "Add Reward"}
          disabled={creating}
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

export default AddRewardForm;
