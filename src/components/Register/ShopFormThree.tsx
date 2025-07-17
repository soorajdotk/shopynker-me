import { useFormContext } from "react-hook-form";

const ShopFormThree = () => {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  return (
    <div className="w-11/12 flex flex-col gap-2 max-sm:text-sm">
      {/*  DISTRICT */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          District
        </label>

        <input
          {...register("district")}
          placeholder="Enter District"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.district && (
          <p className="text-red-500">{errors.district?.message?.toString()}</p>
        )}
      </div>

      {/*  Constituency */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Constituency
        </label>

        <input
          {...register("constituency")}
          placeholder="Enter Constituency"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.constituency && (
          <p className="text-red-500">
            {errors.constituency?.message?.toString()}
          </p>
        )}
      </div>

      {/*  Address */}
      <div className="flex flex-col gap-1">
        <label htmlFor="phone" className="flex items-center text-sm gap-1">
          Full Address
        </label>

        <input
          {...register("address")}
          placeholder="Enter complete address"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.address && (
          <p className="text-red-500">{errors.address?.message?.toString()}</p>
        )}
      </div>

      {/*  Password */}
      <div className="flex flex-col gap-1">
        <label htmlFor="password" className="flex items-center text-sm gap-1">
          Password
        </label>

        <input
          {...register("password")}
          placeholder="**********"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.password && (
          <p className="text-red-500">{errors.password?.message?.toString()}</p>
        )}
      </div>

      {/*  ConfirmPassword */}
      <div className="flex flex-col gap-1">
        <label
          htmlFor="confirmPassword"
          className="flex items-center text-sm gap-1"
        >
          ConfirmPassword
        </label>

        <input
          {...register("confirmPassword")}
          placeholder="**********"
          className="border py-2 px-3 bg-[#F4F4F5] placeholder:text-[#0000004D] rounded text-sm"
        />
        {errors.password && (
          <p className="text-red-500">
            {errors.confirmPassword?.message?.toString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default ShopFormThree;
