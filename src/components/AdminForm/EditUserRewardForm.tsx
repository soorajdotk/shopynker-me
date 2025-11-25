import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import { useEffect, useRef, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import useRewardAcions from "@/hooks/useRewardAcions";
import { updateRewardSchema } from "./validationSchema/updateRewardSchema";
import type { RewardType, UpdateRewardFormType } from "./types/rewardFormType";

const EditUserRewardForm = ({ reward }: { reward: RewardType }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { update, updating, updated } = useRewardAcions();
  const [removedImage, setRemovedImage] = useState<boolean>(false);

  const {
    reset,
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateRewardFormType>({
    resolver: yupResolver(updateRewardSchema),
    mode: "onChange",
  });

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

    setValue("rewardIcon", file, { shouldValidate: true });
    setImageFile(file);

    const reader = new FileReader();
    reader.onload = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setValue("rewardIcon", null, { shouldValidate: true });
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

  useEffect(() => {
    if (reward) {
      const formData = {
        name: reward.name,
        description: reward.description,
        coinsRequired: reward.coinsRequired,
      };
      reset(formData);
      setImagePreview(reward.icon);
      setImageFile(null);
    }
  }, [reward, reset]);

  useEffect(() => {
    if (updated) {
      closeRef.current?.click();
    }
  }, [updated]);

  const onSubmit = (data: UpdateRewardFormType) => {
    const formData = {
      ...data,
      icon: removedImage ? null : imageFile || reward.icon,
    };
    update({ id: reward.id, data: formData });
  };
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="flex flex-col gap-3">
        <RoundedImage
          register={register}
          errors={errors}
          onChange={handleImageChange}
          imagePreview={imagePreview}
          setImagePreview={setImagePreview}
          inputName="rewardIcon"
          removeImage={handleRemoveImage}
          isRounded={false}
        />

        <InputBox<UpdateRewardFormType>
          label="Name"
          type="text"
          inputName="name"
          register={register}
          required={true}
          placeholder="Enter reward name"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />

        <Textarea<UpdateRewardFormType>
          label="Description"
          inputName="description"
          register={register}
          required={false}
          placeholder="Describe the reward"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />

        <InputBox<UpdateRewardFormType>
          label="Coins Required"
          type="text"
          inputName="coinsRequired"
          register={register}
          required={true}
          placeholder="Enter required coins"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
          placeholderText="placeholder:text-[#CFCFCF] placeholder:font-light"
        />
      </div>

      <div className="flex gap-3">
        <SubmitButton text="Update" disabled={updating} />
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

export default EditUserRewardForm;
