import { Dot, Store } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import ErrorRefetch from "../Error/ErrorRefetch";
import { formatString } from "@/utils/formatString";
import type { CustomerType } from "./CustomerDataType";
import CustomerItem from "@/components/Customer/CustomerItem";
import { getCoinHistory } from "@/services/shop/customer_api";
import { formatTo12HourTime, formatToDDMMYYYY } from "@/utils/formatDate";

type datatype = {
  source: {
    QR_SCAN: "qr_scan";
    REFERRAL: "referral";
    BADGE: "badge";
    SHOP_ASSIGNED: "shop_assigned";
  };
  createdAt: string;
  purchaseAmount: number;
};
const CustomerProfile: React.FC<{ customer: CustomerType }> = ({
  customer,
}) => {
  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["coinHistory"],
    queryFn: () => getCoinHistory({ userId: customer.publicId }),
  });

  console.log(data, "---");
  return (
    <div className="p-10 max-md:p-4 max-sm:p-2 overflow-hidden flex flex-col gap-5 w-full bg-[#F9FAFB] min-h-[500px]">
      <CustomerItem customer={customer} />

      <div className="flex gap-2">
        <div className="flex flex-col items-center justify-center relative bg-[#ffffff] w-full px-2 pb-5 rounded-xl">
          {/* <ShoppingBag className="absolute top-2 right-2 w-4" /> */}
          <span className="text-4xl font-semibold pt-5">6</span>
          <span className="font-medium text-xs text-center">Purchases</span>
        </div>

        <div className="flex flex-col items-center justify-center relative bg-[#ffffff] w-full px-2 pb-5 rounded-xl">
          {/* <ShoppingBag className="absolute top-2 right-2 w-4" /> */}
          <span className="text-4xl font-semibold pt-5">#1</span>
          <span className="font-medium text-xs text-center">
            Loyal Customer
          </span>
        </div>

        <div className="flex flex-col items-center justify-center relative bg-[#ffffff] w-full px-2 pb-5 rounded-xl">
          {/* <ShoppingBag className="absolute top-2 right-2 w-4" /> */}
          <span className="text-4xl font-semibold pt-5">6</span>
          <span className="font-medium text-xs text-center">coins earned</span>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="text-xl w-fit font-semibold border-b-2 border-black">
          History
        </span>

        {isLoading ? (
          <p>Loading...</p>
        ) : isError ? (
          <ErrorRefetch message="Something went wrong" onClick={refetch} />
        ) : (
          data.map((history: datatype) => (
            <div className="flex justify-between items-center p-2">
              <div className="flex justify-between items-center bg-[#F5F5F5] rounded-xl p-4">
                <div className="p-3 items-center justify-center rounded-full w-fit bg-[#E1DDFF] h-fit">
                  <Store className="size-5 text-[#3820eb]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-base">
                    {formatToDDMMYYYY(history.createdAt)}
                  </span>
                  <span className="text-[#00000080] flex items-center justify-center text-sm font-medium">
                    {formatString(String(history.source))} <Dot />
                    {formatTo12HourTime(history.createdAt)}
                  </span>
                  <span className=" text-[#00000080] text-xs">
                    Purchase amount:
                    <span className="font-semibold">
                      &#x20B9;{history.purchaseAmount}
                    </span>
                  </span>
                </div>
              </div>

              <span className="text-[#05B016] text-lg pr-3 font-semibold text-nowrap">
                + 1
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CustomerProfile;
