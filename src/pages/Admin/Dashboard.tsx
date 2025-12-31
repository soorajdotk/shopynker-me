import apiClient from "@/lib/apiClient";
import { useQuery } from "@tanstack/react-query";
import { TrendingDown, TrendingUp } from "lucide-react";

type DashboardStat = {
  key: string;
  title: string;
  data: {
    total: number;
    percentageIncrease: number;
  };
};


export default function Dashboard() {
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["admin-dashboard"],
    queryFn: async () => {
      const res = await apiClient.get("/admin/dashboard");
      return res.data;
    },
  });

  console.log("Data", data);

  if(isLoading) return <p>Loading</p>
  if(isError) return <p>Error: {error.message}</p>

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-6">
        Welcome back! Here's what's happening at your school today.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data?.map((card: DashboardStat, index: number) => (
          <div
            key={index}
            className="bg-white border border-gray-300 rounded-2xl p-5 shadow-sm flex flex-col"
          >
            <p className="text-sm text-gray-500">{card.title}</p>

            <h2 className="text-3xl font-semibold mt-1">
              {typeof card.data?.total === "number"
                ? card.data.total.toLocaleString()
                : card.data?.total}
            </h2>

            <p className={`${card.data.percentageIncrease < 0 ? "text-red-500" :"text-green-500"} text-xs items-center gap-3 flex mt-2`}>
              {card.data.percentageIncrease < 0 ? <TrendingDown size={14} /> : <TrendingUp size={14} />}
              
              {`${card.data.percentageIncrease}% from last month`}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
