import { Biohazard } from "lucide-react"
import { useState } from "react"
import { FaAngleDown } from "react-icons/fa";

function HistoryCard() {

  const [isHidden, setIsHidden] = useState<boolean>(true)
  return (
      <div className="flex flex-col gap-5 bg-[#F9F9F9] rounded-md p-3">
        <div className="flex flex-row px-3" onClick={()=>setIsHidden(!isHidden)}>
            <div className="flex justify-center items-center text-[var(--color-text-primary)] rounded-full w-12 bg-blue-800 mr-3">
              <Biohazard/>
            </div>
            <div className="flex font-medium justify-between items-center w-full">
              <div className="flex flex-col">
                <span className="font-semibold text-sm">Fresh Market</span>
                <span className="text-[#7C7C7C] text-[13px]">Purchase reward</span>
                {/* <span className="text-[#7C7C7C] text-[13px]">2024-01-15 • 2:30 PM</span> */}
              </div>
              <span className="text-[#05B016] text-md font-bold flex gap-x-3 items-center">+15 { isHidden? <FaAngleDown />: <FaAngleDown className="rotate-180"/>}</span>
            </div>
        </div>

        <div className={`${isHidden ? 'hidden': ''}`}>
            <div className="bg-white p-2 rounded-lg flex font-medium justify-between items-center w-full">
              <span className="text-[#7C7C7C] text-[13px]">Coin Received</span>
              <span className="text-[#05B016] text-md font-bold">+1</span>
            </div>

            <div className="bg-white p-2 rounded-lg flex font-medium justify-between items-center w-full">
              <span className="text-[#7C7C7C] text-[13px]">Coin Received</span>
              <span className="text-[#05B016] text-md font-bold">+1</span>
            </div>

            <div className="bg-white p-2 rounded-lg flex font-medium justify-between items-center w-full">
              <span className="text-[#7C7C7C] text-[13px]">Coin Received</span>
              <span className="text-[#05B016] text-md font-bold">+1</span>
            </div>
        </div>

      </div>
  )
}

export default HistoryCard