import { Dot, Store } from "lucide-react";
// import { useQuery } from "@tanstack/react-query";
import type { CustomerType } from "./CustomerDataType";
import CustomerItem from "@/components/Customer/CustomerItem";
// import { getFollowerDetails } from "@/services/shop/customer_api";

const CustomerProfile: React.FC<{ customer: CustomerType }> = ({
  customer,
}) => {
  // const { data, isLoading, isError, refetch } = useQuery({
  //   queryKey: ["customerDetails"],
  //   queryFn: () => getFollowerDetails(),
  // });

  // console.log(followerId, "follower");
  // console.log(data);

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
        <span className="text-xl w-fit font-semibold border-b-2 border-[#000]">
          History
        </span>

        <div className="flex justify-between items-center p-2">
          <div className="flex gap-4 items-center">
            <div className="p-3 items-center justify-center rounded-full w-fit bg-[#E1DDFF] h-fit">
              <Store className="size-5 text-[#3820eb]" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-base">Store Name</span>
              <span className="text-[#00000080] text-xs">Purchase reward</span>
              <span className="flex items-center justify-center text-sm font-medium text-[#00000080]">
                12-10-2023 <Dot /> 12:00 PM
              </span>
            </div>
          </div>

          <span className="text-[#05B016] text-lg pr-3 font-semibold text-nowrap">
            + 12
          </span>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
