import InputBox from "../ui/InputBox";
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
      <InputBox
        label="Whatsapp"
        inputName="whatsapp"
        register={register}
        required={false}
        errors={errors}
        placeholder="+91 XXXX XXX XXX"
      />

      <InputBox
        label="Facebook"
        inputName="facebook"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://www.facebook.com/shopname"
      />

      <InputBox
        label="Instagram"
        inputName="instagram"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://www.instagram.com/shopname"
      />

      <InputBox
        label="Email"
        inputName="email"
        register={register}
        required={false}
        errors={errors}
        placeholder="shopemail@email.com"
      />

      <InputBox
        label="Website"
        inputName="website"
        register={register}
        required={false}
        errors={errors}
        placeholder="https://example.com"
      />

      <InputBox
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
