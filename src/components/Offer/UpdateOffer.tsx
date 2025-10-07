import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";
import SubmitButton from "../Button/SubmitButton";
import ImageUploader from "../Upload/ImageUploader";
import { yupResolver } from "@hookform/resolvers/yup";
import useOfferActions from "@/hooks/useOfferActions";
import { formatDateForInput } from "@/utils/formatDate";
import React, { useEffect, useRef, useState } from "react";
import { updateOfferSchema } from "./validationSchema/updateOfferSchema";
import type { OfferItemProps, UpdateOfferType } from "./type/CreateOfferType";

const UpdateOffer = ({ offer }: { offer: OfferItemProps }) => {
  const { user } = useAuth();
  const closeRef = useRef<HTMLButtonElement>(null);
  const { update, updated, updating } = useOfferActions();
  const [imagePreview, setImagePreview] = useState<string | null>(
    offer.coverImage || null
  );

  const {
    setValue,
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateOfferType>({
    resolver: yupResolver(updateOfferSchema),
    mode: "onChange",
    defaultValues: {
      title: offer.title,
      description: offer.description,
      requiredCoins: offer.requiredCoins,
      maxRedeem: offer.maxRedeem,
      validFrom: formatDateForInput(offer.validFrom) as any,
      validTo: formatDateForInput(offer.validTo) as any,
      coverImage: null, // start as null, we'll handle preview separately
    },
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

  const onSubmit = (data: UpdateOfferType) => {
    update({ formData: data, shopId: user?.publicId || "", rewardId: offer.id });
  };

  useEffect(() => {
    if (updated) closeRef.current?.click();
  }, [updated]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-2 overflow-y-scroll"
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
        placeholder="Optional"
        label="Valid From"
        inputName="validFrom"
        register={register}
        required={true}
        errors={errors}
        type="date"
      />

      <InputBox
        placeholder="Optional"
        label="Valid To"
        inputName="validTo"
        register={register}
        required={true}
        errors={errors}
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

      <SubmitButton text="Update Offer" disabled={updating} />
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default UpdateOffer;
