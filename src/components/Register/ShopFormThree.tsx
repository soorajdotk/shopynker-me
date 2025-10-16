import InputBox from "../ui/InputBox";
import Textarea from "../ui/Textarea";
import { useFormContext } from "react-hook-form";

const ShopFormThree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="w-11/12 flex flex-col gap-2 max-sm:text-sm">
      <InputBox
        label="Landmark"
        inputName="landmark"
        register={register}
        required={false}
        errors={errors}
        placeholder="Near hospital, market, etc."
      />

      <InputBox
        label="District"
        inputName="district"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter District"
      />

      <InputBox
        label="Constituency"
        inputName="constituency"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Constituency"
      />

      <Textarea
        label="Address"
        inputName="address"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter Address"
      />

      <InputBox
        label="Password"
        inputName="password"
        register={register}
        required
        errors={errors}
        placeholder="Enter Password"
        type="password"
      />

      <InputBox
        label="Confirm Password"
        inputName="confirmPassword"
        register={register}
        required
        errors={errors}
        placeholder="Confirm Password"
      />
    </div>
  );
};

export default ShopFormThree;
