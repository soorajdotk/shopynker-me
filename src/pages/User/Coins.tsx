import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { GiTwoCoins } from "react-icons/gi";
import HistoryCard from "./HistoryCard";
import { useState } from "react";
import RewardCard from "./RewardCard";

const Coins = () => {

  const Navigate = useNavigate(); 
  const [tabItemSelected, setTabItemSelected] = useState<String>("Rewards");
  return (
    <section className="px-5 pt-5 overflow-hidden flex flex-col gap-5 w-full pb-20">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft onClick={ ()=> Navigate('/profile') } className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]" />
        <h2 className="text-xl font-semibold">My Coins</h2>
      </div>

      <div className="flex justify-center items-center gap-2 bg-[#F9F9F9] rounded-md h-30 p-5">
        <div className="flex gap-3 items-center">
          <GiTwoCoins className="text-black size-8"/>
          <div className="flex flex-col">
            <span className="text-xl font-semibold">129</span>
            <span className="text-sm">Coins</span>
          </div>
        </div>
      </div>

      <div className="flex justify-start font-medium text-[#00000080]">
        <span className={`${ tabItemSelected === "Rewards"? "text-black": ""} p-3`} onClick={()=> setTabItemSelected("Rewards")}>
          Rewards 
          <div className={`${ tabItemSelected === "Rewards"? "h-1 bg-black rounded-2xl transition-all duration-400": ""}`} > </div>
        </span>
        <span className={`${ tabItemSelected === "History"? "text-black": ""} p-3`}  onClick={()=> setTabItemSelected("History")}>
          History
          <div className={`${ tabItemSelected === "History"? "h-1 bg-black rounded-2xl  transition-all duration-400": ""}`} > </div>
        </span>
      </div>

    { tabItemSelected === "History" && 
      <div className="flex flex-col gap-3 ">
        <HistoryCard/>
        <HistoryCard/>
        <HistoryCard/>
        <HistoryCard/>
      </div>
    }

    { tabItemSelected === "Rewards" && 
      <div className="flex flex-col gap-3">
        <RewardCard/>
      </div>
    }

    </section>
  );
};

export default Coins;

