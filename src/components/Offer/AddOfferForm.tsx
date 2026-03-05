import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";
import SubmitButton from "../Button/SubmitButton";
import { useEffect, useRef, useState } from "react";
import ImageUploader from "../Upload/ImageUploader";
import useOfferActions from "@/hooks/useOfferActions";
import { yupResolver } from "@hookform/resolvers/yup";
import { offerSchema } from "./validationSchema/offerSchema";
import type { CreateOfferType } from "./type/CreateOfferType";

const AddOfferForm = () => {
  const { user } = useAuth();
  const closeRef = useRef<HTMLButtonElement>(null);
  const { create, created, creating } = useOfferActions();
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateOfferType>({
    resolver: yupResolver(offerSchema),
    mode: "onChange",
  });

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

  const onSubmit = (data: CreateOfferType) => {
    create({ formData: data, shopId: user?.publicId || "" });
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-2 max-h-[80vh] overflow-y-scroll"
    >
      <InputBox
        label="Offer Name"
        inputName="title"
        register={register}
        required={true}
        errors={errors}
        placeholder="Offer title"
      />

      <Textarea
        label="Description"
        inputName="description"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Description"
        rows={4}
      />

      <InputBox
        label="Required Coins"
        inputName="requiredCoins"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Required Coins"
        type="number"
      />

      <InputBox
        label="Max Redemotions/User"
        inputName="maxRedeem"
        register={register}
        required={true}
        errors={errors}
        placeholder="1 (Optional)"
        type="number"
      />

      <InputBox
        label="Valid From"
        inputName="validFrom"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Valid From"
        type="date"
      />

      <InputBox
        label="Valid To"
        inputName="validTo"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Valid To"
        type="date"
      />

      <ImageUploader
        inputName="coverImage"
        errors={errors}
        register={register}
        imagePreview={imagePreview}
        onChange={handleImageChange}
        removeImage={handleRemoveImage}
        setImagePreview={setImagePreview}
      />

      <SubmitButton text="Create Offer" disabled={creating} />
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default AddOfferForm;
