import { ChevronLeft } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { GiTwoCoins } from "react-icons/gi";
import HistoryCard from "../../components/Items Cards/HistoryCard";
import { useState } from "react";
import RewardCard from "../../components/Items Cards/RewardCard";
import leafO from "../../../public/leafO.png";
import leafG from "../../../public/leafG.svg";
import leaf from "../../../public/leaf.svg";
import { useQuery } from "@tanstack/react-query";
import apiClient from "@/lib/apiClient";
import { useAuth } from "@/context/AuthContext";

type coinData = {
  coinCount: number;
  totalPurchaseAmount: number;
  shop: {
    username: string;
    name: string;
    publicId: string;
  };
};

const Coins = () => {
  const Navigate = useNavigate();
  const [tabItemSelected, setTabItemSelected] = useState<String>("Rewards");
  const location = useLocation();

  const { user } = useAuth();

  const {
    data: coinDetails,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["reward-coin", user?.publicId],
    queryFn: async () => {
      const res = await apiClient.get(
        `/coins/summary/user/${user?.publicId}`
      );
      return res.data.data;
    },
  });

  console.log(coinDetails);

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error: ${error.message}</p>;
  return (
    <section className="px-5 pt-5 overflow-hidden flex flex-col gap-5 w-full pb-20">
      <div className="flex items-center py-5 justify-center w-full">
        <ChevronLeft
          onClick={() => Navigate(location.state.from)}
          className="absolute left-5 p-2 size-8 rounded-full bg-[#F9F9F9]"
        />
        <h2 className="text-xl font-semibold">My Coins</h2>
      </div>

      <div className="bg-[url('/frameCoin.png')] bg-cover bg-[#f8f8f8] flex justify-center items-center gap-2 rounded-md h-30 relative">
        <div className="absolute inset-0 pointer-events-none">
          <img className="absolute -left-2 -top-2" src={leafO} />
          <img className="absolute -right-2 -bottom-2" src={leafG} />
          <img className="absolute -right-5 -top-5" src={leaf} />
        </div>

        <div className="flex gap-3 items-center">
          <GiTwoCoins className="text-[#E38821] size-8" />
          <div className="flex flex-col">
            <span className="text-xl text-[#60A84C] font-semibold">129</span>
            <span className="text-sm text-[#7C7C7C]">Coins</span>
          </div>
        </div>
      </div>

      <div className="flex justify-start font-medium text-[#00000080]">
        <span
          className={`${tabItemSelected === "Rewards" ? "text-black" : ""} p-3`}
          onClick={() => setTabItemSelected("Rewards")}
        >
          Rewards
          <div
            className={`${
              tabItemSelected === "Rewards"
                ? "h-1 bg-black rounded-2xl transition-all duration-400"
                : ""
            }`}
          >
            {" "}
          </div>
        </span>
        <span
          className={`${tabItemSelected === "History" ? "text-black" : ""} p-3`}
          onClick={() => setTabItemSelected("History")}
        >
          History
          <div
            className={`${
              tabItemSelected === "History"
                ? "h-1 bg-black rounded-2xl  transition-all duration-400"
                : ""
            }`}
          >
            {" "}
          </div>
        </span>
      </div>

      {tabItemSelected === "History" && (
        <div className="flex flex-col gap-3 ">
          {coinDetails.map((item: coinData, index: number) => (
            <HistoryCard key={index} data={item} />
          ))}
        </div>
      )}

      {tabItemSelected === "Rewards" && (
        <div className="flex flex-col gap-3">
          <RewardCard />
        </div>
      )}
    </section>
  );
};

export default Coins;
