import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { SheetClose } from "../ui/sheet";
import { useForm } from "react-hook-form";
import { useEffect, useRef, useState } from "react";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import usePromotionActions from "@/hooks/usePromotionActions";
import { type PromotionFormType } from "./types/PromotionFormType";
import { promotionSchema } from "./validationSchema/PromotionSchema";
import RoundedImage from "./elements/RoundedImage";

const AddPromotionForm = () => {
    const closeRef = useRef<HTMLButtonElement>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const { create, creating, created } = usePromotionActions();
    const {
        register,
        setValue,
        handleSubmit,
        formState: { errors },
    } = useForm<PromotionFormType>({
        resolver: yupResolver(promotionSchema),
        mode: "onChange",
    });

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                console.error("File should be less than 5MB");
                return;
            }

            setValue("promotionImage", file);
            const reader = new FileReader();
            reader.onload = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setValue("promotionImage", null);
        setImagePreview(null);
    };

    const onSubmit = (data: PromotionFormType) => {
        create({ formData: data });
    };

    useEffect(() => {
        if (created) closeRef.current?.click();
    }, [created]);

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="flex flex-col gap-3 p-2 justify-between h-full overflow-y-scroll pb-5"
            style={{ scrollbarWidth: "none" }}
        >
            <div className="flex flex-col gap-3">
                <RoundedImage
                    removeImage={handleRemoveImage}
                    imagePreview={imagePreview}
                    setImagePreview={setImagePreview}
                    errors={errors}
                    register={register}
                    inputName="promotionImage"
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
                    className="border-[#E9E9E9] bg-[#FFFFFF]"
                    placeholderText="placeholder:text-[#CFCFCF]"
                />

                <InputBox
                    inputName="redirectUrl"
                    placeholder="Enter a url to redirect to"
                    required={false}
                    register={register}
                    label="Redirect URL"
                    errors={errors}
                    className="border-[#E9E9E9]  bg-[#FFFFFF]"
                    placeholderText="placeholder:text-[#CFCFCF]"
                />

                <Textarea
                    inputName="description"
                    register={register}
                    label="Description"
                    placeholder="Description about the promotion"
                    rows={4}
                    errors={errors}
                    required={false}
                    className="border-[#E9E9E9] bg-[#FFFFFF] placeholder:text-[#CFCFCF]"
                />
            </div>

            <div className="flex gap-3">
                <SubmitButton text="Add Promotion" disabled={creating} />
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

export default AddPromotionForm;
