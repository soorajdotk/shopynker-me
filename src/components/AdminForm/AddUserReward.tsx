import Textarea from "../ui/Textarea";
import InputBox from "../ui/InputBox";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import SubmitButton from "../Button/SubmitButton";
import RoundedImage from "./elements/RoundedImage";
import { useEffect, useRef, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import useRewardAcions from "@/hooks/useRewardAcions";
import type { RewardFormType } from "./types/rewardFormType";
import { rewardSchema } from "./validationSchema/rewardSchema";

const AddUserReward = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { create, creating, created } = useRewardAcions();
  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RewardFormType>({
    resolver: yupResolver(rewardSchema),
    mode: "onChange",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        console.error("File should be less than 5MB");
        return;
      }

      setValue("rewardIcon", file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setValue("rewardIcon", null);
    setImagePreview(null);
  };

  const onSubmit = (data: RewardFormType) => {
    create(data);
  };

  useEffect(() => {
    if (created) {
      closeRef.current?.click();
    }
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-4 justify-between h-full overflow-y-scroll pb-5 font-"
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

        <InputBox<RewardFormType>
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

        <Textarea<RewardFormType>
          label="Description"
          inputName="description"
          register={register}
          required={false}
          placeholder="Describe the reward"
          errors={errors}
          className="border-[#E9E9E9] bg-[#FFFFFF]"
        />

        <InputBox<RewardFormType>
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
        <SubmitButton text="Add Reward" disabled={creating} />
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

export default AddUserReward;
