import { forwardRef } from "react";
import { User } from "lucide-react";
import { getFullName } from "@/utils/stringActions";
import { career_img } from "@/constants/ImageExport";
import type { CustomerType } from "./CustomerDataType";

const CustomerItem = forwardRef<HTMLDivElement, { customer: CustomerType }>(
  ({ customer }, ref) => {
    return (
      <div
        ref={ref as any}
        className="flex flex-col bg-[#fff] p-2 gap-2 rounded-md"
      >
        <div className="flex  bg-[#F3F4F6] relative rounded-md">
          <img
            src={customer.profileImage || career_img}
            alt=""
            className="w-32 rounded-md"
          />

          <div className="flex flex-col gap-2 p-3 text-sm w-full">
            <span className="font-medium text-base text-start">{customer.username}</span>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="text-[#707070]">
                {getFullName(customer.firstName, customer.lastName)}
              </span>
            </div>

            <div className="flex justify-between w-full">
              <div className="flex flex-col gap-1">
                <span className="text-[#707070]">Coins earned</span>
                <span className="font-semibold text-start">{customer.coinCount}</span>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#707070]">Purchase</span>
                <span className="font-semibold">12</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

export default CustomerItem;
