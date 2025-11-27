import { Biohazard } from "lucide-react";
import { GiTwoCoins } from "react-icons/gi";
import SheetWrapper from "../ui/SheetWrapper";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { redeemReward } from "@/services/public/public_api";
import type { AxiosError } from "axios";

type redeemData = {
  id: number;
  name: string;
  description: string;
  coinsRequired: number;
  icon: string | null;
};

const schema = yup.object().shape({
  address: yup
    .string()
    .required("Address is required")
    .min(6, "Address too short"),
});

function RewardCard({
  data,
  totalCoin,
}: {
  data: redeemData;
  totalCoin: number;
}) {
  const canRedeem = totalCoin >= data.coinsRequired;

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<{ address: string }>({
    resolver: yupResolver(schema),
    mode: "onChange",
  });

  // ✅ Redeem Mutation
  const RedeemMutation = useMutation({
    mutationFn: (payload: { address: string; rewardId: number })=> redeemReward(payload),
    onSuccess: (data) => {
      toast.success(data.message || "Reward redeemed successfully ✅");
    },
    onError: (error: AxiosError<{ message?: string }>) => {
      const message =
        error?.response?.data?.message ||
        error?.message ||
        "Something went wrong ❌";

      toast.error(message);
    },
  });

  // ✅ Form Submit
  const onSubmit = (formData: { address: string }) => {
    RedeemMutation.mutate({
      address: formData.address,
      rewardId: data.id,
    });
  };

  const isSubmitting = RedeemMutation.isPending;

  return (
    <div className="flex items-center gap-3 h-fit bg-[#F9F9F9] rounded-md p-3">
      <Biohazard className="text-blue-800 mx-3" size={60} />

      <div className="font-medium w-full">
        <div className="flex flex-col">
          <span className="font-semibold text-lg">{data.name}</span>

          <span className="text-[#7C7C7C] text-[10px]">
            {data.description}
          </span>

          <div className="flex items-center gap-2 text-[#302e2e] text-[13px]">
            <GiTwoCoins size={16} className="text-yellow-500" />
            <span>{data.coinsRequired} coins required</span>
          </div>

          {/* Bottom Sheet Trigger */}
          <SheetWrapper
            trigger={
              <button
                disabled={!canRedeem}
                className={`mt-5 px-3 py-2 rounded-md w-full text-white ${
                  canRedeem
                    ? "bg-[#4D52D7] hover:bg-indigo-600"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                Redeem
              </button>
            }
            title="Redeem"
            description="Enter shipping address"
            side="bottom"
          >
            {/* ✅ Sheet Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="space-y-3 p-5 w-full"
            >
              <label className="text-sm font-medium">Delivery Address:</label>

              <input
                type="text"
                placeholder="Enter full address"
                {...register("address")}
                className="border p-2 rounded-md w-full outline-none focus:ring focus:ring-indigo-400"
              />

              {errors.address && (
                <p className="text-red-500 text-xs">
                  {errors.address.message}
                </p>
              )}

              <button
                disabled={!isValid || isSubmitting}
                type="submit"
                className={`rounded-md px-4 py-2 w-full text-white ${
                  isValid && !isSubmitting
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
              >
                {isSubmitting ? "Processing..." : "Confirm Redeem"}
              </button>
            </form>
          </SheetWrapper>
        </div>
      </div>
    </div>
  );
}

export default RewardCard;
