import Input from "../ui/Input";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";
import useOfferActions from "@/hooks/useOfferActions";
import { yupResolver } from "@hookform/resolvers/yup";
import { offerSchema } from "./validationSchema/offerSchema";
import type { CreateOfferType } from "./type/CreateOfferType";
import { useEffect, useRef } from "react";
import { SheetClose } from "../ui/sheet";

const AddOfferForm = () => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const { user } = useAuth();
  const { create, created, creating } = useOfferActions();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CreateOfferType>({
    resolver: yupResolver(offerSchema),
  });

  const onSubmit = (data: any) => {
    create({ formData: data, shopId: user.publicId });
  };

  useEffect(() => {
    if (created) closeRef.current?.click();
  }, [created]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-2 p-2 h-[500px] overflow-y-scroll"
    >
      <Input
        label="Offer Name"
        inputName="title"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Offer Name"
      />
      <Input
        label="Description"
        inputName="description"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Description"
      />

      <Input
        label="Required Coins"
        inputName="requiredCoins"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Required Coins"
        type="number"
      />

      <Input
        label="Max Redeem"
        inputName="maxRedeem"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Max Redeem"
        type="number"
      />

      <Input
        label="Valid From"
        inputName="validFrom"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Valid From"
        type="date"
      />

      <Input
        label="Valid To"
        inputName="validTo"
        register={register}
        required={true}
        errors={errors}
        placeholder="Enter Valid To"
        type="date"
      />

      <button disabled={creating} type="submit">
        {creating ? "Creating..." : "Create Offer"}
      </button>
      <SheetClose asChild>
        <button ref={closeRef} className="hidden" />
      </SheetClose>
    </form>
  );
};

export default AddOfferForm;
