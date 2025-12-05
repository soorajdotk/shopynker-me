import { TrendingUp } from "lucide-react";

export default function Dashboard() {
  const cards = [
    { title: "Total Shops", value: "2,847", change: "8.2% from last month" },
    { title: "Active Users", value: "45,231", change: "8.2% from last month" },
    {
      title: "Total Products",
      value: "128,459",
      change: "8.2% from last month",
    },
    {
      title: "Coins Collected Today",
      value: "12,847",
      change: "8.2% from last month",
    },
    {
      title: "Active Shops (Tod)",
      value: "2,234",
      change: "8.2% from last month",
    },
    { title: "Top Performers", value: "156", change: "8.2% from last month" },
    { title: "Badges Earned", value: "8,923", change: "8.2% from last month" },
    {
      title: "Redemptions Today",
      value: "1,247",
      change: "8.2% from last month",
    },
  ];

  return (
    <div className="w-full p-5 bg-[#F9F9F9] flex flex-col gap-5">
      <h1 className="text-4xl font-medium">Dashboard</h1>
      <p className="text-sm text-gray-500 mb-6">
        Welcome back! Here's what's happening at your school today.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white border border-gray-300 rounded-2xl p-5 shadow-sm flex flex-col"
          >
            <p className="text-sm text-gray-500">{card.title}</p>
            <h2 className="text-3xl font-semibold mt-1">{card.value}</h2>
            <p className="text-xs items-center  gap-3 flex text-green-500 mt-2">
              <TrendingUp /> {card.change}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
