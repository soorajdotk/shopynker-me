import { Biohazard } from "lucide-react"
import { GiTwoCoins } from "react-icons/gi"

function RewardCard() {
  return (
    <div className="flex items-center gap-3 bg-[#F9F9F9] rounded-md p-3">
        
        <Biohazard className=" text-blue-800 mx-3 size-15"/>
        <div className="font-medium w-full">
          <div className="flex flex-col">
            <span className="font-semibold text-lg">Free Tshirt</span>
            <span className="text-[#7C7C7C] text-[10px]">Get a branded t-shirt from our collection</span>
            <div className="flex items-center gap-2 text-[#302e2e] text-[13px]"><GiTwoCoins className="size-5"/> <span>100 coins required</span></div>
            <button className="bg-[#4D52D7] rounded-md px-3 py-2 text-white mt-5">Redeem</button>
          </div>
        </div>
      </div>

  )
}

export default RewardCard