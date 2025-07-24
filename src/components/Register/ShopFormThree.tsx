import Input from "../ui/Input";
import Textarea from "../ui/Textarea";
import { useFormContext } from "react-hook-form";

const ShopFormThree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="w-11/12 flex flex-col gap-2 max-sm:text-sm">
      <Input
        label="District"
        inputName="district"
        register={register}
        required={false}
        errors={errors}
        placeholder="Enter District"
      />

      <Input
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

      <Input
        label="Password"
        inputName="password"
        register={register}
        required
        errors={errors}
        placeholder="Enter Password"
        type="password"
      />

      <Input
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
