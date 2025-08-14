import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import {
  getShopTimings,
  updateShopTimings,
} from "@/services/shop/shop_settings";
import { useForm, useFieldArray } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import ToggleButton from "../Button/ToggleButton";
import React from "react";
import { openTimeSchema } from "./validationSchema/openTimeSchema";
import { WEEKDAYS } from "@/constants/data";
import SubmitButton from "../Button/SubmitButton";
import { Bell } from "lucide-react";
import ErrorRefetch from "../Error/ErrorRefetch";
import TimingSettingSkeleton from "../Skeleton/TimingSettingSkeleton";

const ShopTimeSettings = () => {
  const { user } = useAuth();
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["shopTimeSettings"],
    queryFn: () => getShopTimings(user?.publicId),
  });

  const {
    control,
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(openTimeSchema),
    defaultValues: {
      timings: [],
    },
  });

  const { fields, replace } = useFieldArray({
    control,
    name: "timings",
  });

  // Set data after fetch
  React.useEffect(() => {
    if (data) {
      // Map the fetched timings to trim seconds
      const formatted = data.map((item: any) => ({
        ...item,
        openTime: item.openTime?.slice(0, 5) || "",
        closeTime: item.closeTime?.slice(0, 5) || "",
      }));
      replace(formatted);
    }
  }, [data, replace]);

  const onSubmit = (formData: any) => {
    console.log("Submitted timings:", formData);
    updateShopTimings({ shopId: user?.publicId, formData });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-2 bg-[#F9FAFB] flex flex-col gap-2 border border-[#E5E5E5] rounded-lg mb-10 py-3 px-5 max-sm:px-2 "
    >
      <div className="flex items-center gap-2">
        <Bell />
        <h4 className="text-lg font-semibold">Weekly Timing</h4>
      </div>

      {isError ? (
        <ErrorRefetch message="Something went wrong" onClick={refetch} />
      ) : isLoading ? (
        <TimingSettingSkeleton />
      ) : (
        fields.map((field, index) => {
          const isClosed = watch(`timings.${index}.isClosedToday`);
          return (
            <div key={field.id} className=" rounded-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{WEEKDAYS[field.dayOfWeek]}</span>
                <ToggleButton
                  open={!isClosed}
                  onClick={() =>
                    setValue(`timings.${index}.isClosedToday`, !isClosed)
                  }
                />
              </div>

              {!isClosed && (
                <div className="flex items-center gap-2 w-full justify-around">
                  <div>
                    <input
                      {...register(`timings.${index}.openTime`)}
                      type="text"
                      placeholder="Opening Time (e.g. 09:00)"
                      className="border p-2 rounded outline-none placeholder:text-[#989898] w-full bg-[#fff]"
                    />
                    {errors.timings?.[index]?.openTime && (
                      <p className="text-red-500 text-sm">
                        {errors.timings[index].openTime.message}
                      </p>
                    )}
                  </div>

                  <span className="text-[#989898] text-sm">to</span>

                  <div>
                    <input
                      {...register(`timings.${index}.closeTime`)}
                      type="text"
                      placeholder="Closing Time (e.g. 21:00)"
                      className="border p-2 rounded outline-none placeholder:text-[#989898] w-full bg-[#fff]"
                    />
                    {errors.timings?.[index]?.closeTime && (
                      <p className="text-red-500 text-sm">
                        {errors.timings[index].closeTime.message}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}

      <SubmitButton text="Save" />
    </form>
  );
};

export default ShopTimeSettings;
