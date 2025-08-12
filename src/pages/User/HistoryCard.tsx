import { Biohazard } from "lucide-react"

function HistoryCard() {
  return (
    <div className="flex items-center gap-2 bg-[#F9F9F9] rounded-md p-3">
        <div className="flex justify-center items-center text-[var(--color-text-primary)] rounded-full w-15 h-13 bg-blue-800">
            <Biohazard/>
        </div>
        <div className="flex font-medium justify-between items-center w-full">
          <div className="flex flex-col">
            <span className="font-semibold text-sm">Fresh Market</span>
            <span className="text-[#7C7C7C] text-[10px]">Purchase reward</span>
            <span className="text-[#7C7C7C] text-[13px]">2024-01-15 • 2:30 PM</span>
          </div>
          <span className="text-[#05B016] text-md">+15</span>
        </div>
      </div>

  )
}

export default HistoryCard