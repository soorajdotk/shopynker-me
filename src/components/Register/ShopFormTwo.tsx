import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import { useFormContext } from "react-hook-form";

const ShopFormTwo = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="w-11/12 flex flex-col gap-2 max-sm:text-sm">
      {/* Whatsapp */}
      <Input
        label="Whatsapp"
        inputName="whatsapp"
        register={register}
        required={false}
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
      />

      <Input
        label="Facebook"
        inputName="facebook"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://www.facebook.com/shopname"
      />

      <Input
        label="Instagram"
        inputName="instagram"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://www.instagram.com/shopname"
      />

      <Input
        label="Email"
        inputName="email"
        register={register}
        required={false}
        errors={errors}
        placeholder="shopemail@email.com"
      />

      <Input
        label="Website"
        inputName="website"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://example.com"
      />

      <Input
        label="GST Number (Optional)"
        inputName="gstNumber"
        register={register}
        required={false}
        errors={errors}
        placeholder="2A XXXX XXX XXX"
      />

      <Textarea
        label="About your shop"
        inputName="about"
        register={register}
        required={false}
        errors={errors}
        placeholder="Tell your customer about your shop"
      />
    </div>
  );
};

export default ShopFormTwo;
