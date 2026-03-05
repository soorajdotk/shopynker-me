import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import type { SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import React, { useEffect, useRef, useState } from "react";
import useLuckyDrawAction from "@/hooks/useLuckyDrawAction";
import { luckyDrawSchema } from "./validationSchema/luckyDrawSchema";
import type { LuckyDrawFormData } from "../Product/types/ProductFormData";
import type { LuckyDrawDataType } from "../LuckyDrawCard/LuckyDrawType";

const AddRewardForm = ({
  defaultData,
}: {
  defaultData?: LuckyDrawDataType;
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, creating, created, update, updated } = useLuckyDrawAction();
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LuckyDrawFormData>({
    resolver: yupResolver(luckyDrawSchema),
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
        setImagePreview(defaultData.coverImage.fileName);
      } else {
        setImagePreview(null);
      }
    } else {
      // Reset form when adding a new reward
      reset({
        title: "",
        description: "",
        startAt: "",
        endAt: "",
      });
      setImagePreview(null);
    }
  }, [defaultData, reset]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        console.error("File should be less than 5MB");
        return;
      }

      setValue("coverImage", file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setValue("coverImage", null);
    setImagePreview(null);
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
      setImagePreview(null);
    }
  }, [created, updated, reset]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (errors) => {
        console.log("FORM ERRORS ❌", errors);
      })}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      <RoundedImage
        register={register}
        errors={errors}
        onChange={handleImageChange}
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        inputName="coverImage"
        removeImage={handleRemoveImage}
      />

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
        label="Coins Required"
        type="number"
        inputName="coinRequired"
        register={register}
        required
        placeholder="Enter required coins"
        errors={errors}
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
