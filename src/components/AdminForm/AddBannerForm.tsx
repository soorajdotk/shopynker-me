import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import useBannerActions from "@/hooks/useBannerActions";
import { type BannerFormType } from "./types/BannerFormType";
import { bannerSchema } from "./validationSchema/BannerSchema";
import UploadImage from "./elements/UploadImage";

const AddBannerForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const { create, creating, created } = useBannerActions();
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm<BannerFormType>({
    resolver: yupResolver(bannerSchema),
    mode: "onChange",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        console.error("File should be less than 5MB");
        return;
      }

      setValue("bannerImage", file);
      const reader = new FileReader();
      reader.onload = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }

  const onSubmit = (data: BannerFormType) => {
    create({ formData: data });
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 p-2 overflow-y-scroll"
    >
      <UploadImage
        imagePreview={imagePreview}
        setImagePreview={setImagePreview}
        errors={errors}
        register={register}
        inputName="bannerImage"
        onChange={handleImageChange}
      />

      <InputBox
        inputName="sortOrder"
        placeholder="Enter a sorting Order"
        required={false}
        register={register}
        label="Sort Order"
        type="number"
        errors={errors}
      />

      <InputBox
        inputName="redirectUrl"
        placeholder="Enter a url to redirect to"
        required={false}
        register={register}
        label="Redirect URL"
        errors={errors}
      />

      <Textarea
        inputName="description"
        register={register}
        label="Description"
        placeholder="Description about the banner"
        rows={4}
        errors={errors}
        required={false}
      />

      <SubmitButton text="Add Banner" disabled={creating} />
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default AddBannerForm;
