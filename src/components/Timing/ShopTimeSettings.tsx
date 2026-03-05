import {
  getShopTimings,
  updateShopTimings,
} from "@/services/shop/shop_settings";
import { useEffect } from "react";
import { Bell } from "lucide-react";
import TimeDropdown from "./TimeDropdown";
import { WEEKDAYS } from "@/constants/data";
import { useAuth } from "@/context/AuthContext";
import { useQuery } from "@tanstack/react-query";
import ErrorRefetch from "../Error/ErrorRefetch";
import ToggleButton from "../Button/ToggleButton";
import SubmitButton from "../Button/SubmitButton";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, useFieldArray } from "react-hook-form";
import { openTimeSchema } from "./validationSchema/openTimeSchema";
import TimingSettingSkeleton from "../Skeleton/TimingSettingSkeleton";

interface ShopTiming {
  dayOfWeek: number;       // 0–6 (Sun–Sat)
  openTime: string;        // "HH:MM:SS"
  closeTime: string;       // "HH:MM:SS"
  isClosedToday: boolean;
}

const ShopTimeSettings = () => {
  const { user } = useAuth();
  const { data, isError, isLoading, refetch } = useQuery({
    queryKey: ["shopTimeSettings"],
    queryFn: () => getShopTimings(user?.publicId || ""),
  });

  const {
    control,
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
  useEffect(() => {
    if (data) {
      // Map the fetched timings to trim seconds
      const formatted = data.map((item: ShopTiming) => ({
        ...item,
        openTime: item.openTime?.slice(0, 5) || "",
        closeTime: item.closeTime?.slice(0, 5) || "",
      }));
      replace(formatted);
    }
  }, [data, replace]);

  const onSubmit = (formData: unknown) => {
    updateShopTimings({ shopId: user?.publicId || "", formData });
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
          const openTime = watch(`timings.${index}.openTime`);
          const closeTime = watch(`timings.${index}.closeTime`);

          return (
            <div key={field.id} className=" rounded-md space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{WEEKDAYS[field.dayOfWeek]}</span>
                <ToggleButton
                  disabled={false}
                  open={!isClosed}
                  onClick={() =>
                    setValue(`timings.${index}.isClosedToday`, !isClosed)
                  }
                />
              </div>

              {!isClosed && (
                <div className="flex items-center gap-2 w-full justify-around">
                  <div className="flex-1">
                    <TimeDropdown
                      value={openTime || ""}
                      onChange={(value) =>
                        setValue(`timings.${index}.openTime`, value)
                      }
                      placeholder="Opening Time"
                      error={errors.timings?.[index]?.openTime}
                    />
                  </div>

                  <span className="text-[#989898] text-sm px-2">to</span>

                  <div className="flex-1">
                    <TimeDropdown
                      value={closeTime || ""}
                      onChange={(value) =>
                        setValue(`timings.${index}.closeTime`, value)
                      }
                      placeholder="Closing Time"
                      error={errors.timings?.[index]?.closeTime}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })
      )}

      <SubmitButton text="Save" className="w-full" />
    </form>
  );
};

export default ShopTimeSettings;
