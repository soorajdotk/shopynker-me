import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, MoveRight, Star, XCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getPlans } from "@/services/shop/subscription_api";
import useSubscriptionActions from "@/hooks/useSubscriptionAction";

interface Plan {
  id: number;
  name: string;
  monthlyPrice: number;
  yearlyPrice?: number;
  features: Record<string, boolean | number>;
}

const Subscription = () => {
  const { user } = useAuth();
  const shopPublicId: string | undefined = user?.publicId ?? undefined;
  const navigate = useNavigate();

  const [plans, setPlans] = useState<Plan[]>([]);
  const { currentPlan, cancelSubscription, cancellingSubscription } = useSubscriptionActions(shopPublicId);
  // currentPlan is the active subscription object from /subscriptions
  // currentPlan.plan.id matches the plan id; currentPlan.id is the subscription id for cancellation
  const currentPlanId = currentPlan?.plan?.id ?? null;
  const currentSubscriptionId = currentPlan?.id ?? null;

  // 🔹 Fetch Plans
  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await getPlans();

        const planArray = Array.isArray(res?.data)
          ? res.data
          : Array.isArray(res)
            ? res
            : [];

        setPlans(planArray);
      } catch (error) {
        console.error("Failed to fetch plans", error);
        setPlans([]);
      }
    };

    fetchPlans();
  }, []);

  const formatFeatureLabel = (key: string, value: boolean | number) => {
    const result = key.replace(/([A-Z])/g, " $1");
    const finalKey = result.charAt(0).toUpperCase() + result.slice(1);
    if (typeof value === "number") return `${value} ${finalKey}`;
    return finalKey;
  };

  return (
    <div className="flex flex-col gap-6 w-full justify-center items-center px-6 max-md:px-3 mb-20">
      <div className="flex gap-1 flex-col w-full pt-7">
        <h1 className="text-3xl font-semibold max-md:text-2xl">Select a plan</h1>
        <span className="text-[#7F7F7F]">
          Choose a subscription plan for more shop features
        </span>
      </div>


      <div className="flex flex-col gap-8 w-full">
        {plans.map((plan) => {
          const isPremium = plan.name.toLowerCase().includes("premium");
          const isCurrent = plan.id === currentPlanId;

          return (
            <div key={plan.id} className="flex flex-col relative w-full select-none">
              {isPremium && (
                <div className="border-[#2563EB] border-2 absolute -top-4 left-4 z-10 bg-white px-2 py-1 rounded-xl">
                  <div className="flex gap-2 text-sm items-center font-bold text-[#2563EB]">
                    <Star className="w-4 text-[#2563EB]" fill="#2563EB" />
                    Recommended
                  </div>
                </div>
              )}
              {isCurrent && !isPremium && (
                <div className="bg-[#E7E7E8] absolute -top-4 left-4 z-10 px-3 py-1 rounded-xl text-sm font-semibold">
                  Current
                </div>
              )}
              <div
                className={`rounded-xl border-2 p-6 w-full transition-all ${isPremium
                  ? "border-[#2563EB] bg-[#2563EB] text-white"
                  : "border-[#E7E7E8] bg-white text-gray-900"
                  }`}
              >
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-bold text-2xl">{plan.name}</h3>
                    <p className={`text-sm ${isPremium ? "text-[#92B1F5]" : "text-gray-500"}`}>
                      {isPremium ? "Everything you need to grow" : "Great for starters"}
                    </p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span
                      className={`px-3 py-2 rounded-md font-bold text-lg ${isPremium ? "bg-white text-[#2563EB]" : "bg-[#E6E6E4] text-[#2563EB]"
                        }`}
                    >
                      ₹{plan.monthlyPrice}
                    </span>
                    <span className={`text-xs mt-1 ${isPremium ? "text-[#92B1F5]" : "text-gray-400"}`}>
                      /month
                    </span>
                  </div>
                </div>
                <ul className="text-sm space-y-3 mb-8">
                  {Object.entries(plan.features || {}).map(([key, value]) => {
                    if (value === false || value === 0) return null;
                    return (
                      <li key={key} className="flex items-center gap-3">
                        <Check className={`w-5 h-5 ${isPremium ? "text-white" : "text-green-500"}`} />
                        <span>{formatFeatureLabel(key, value)}</span>
                      </li>
                    );
                  })}
                </ul>
                {isCurrent ? (
                  <div className="flex flex-col gap-3">
                    <div className={`text-center py-4 rounded-lg font-bold border-2 ${isPremium ? "border-white bg-transparent" : "border-[#E7E7E8] bg-gray-50"
                      }`}>
                      Current Plan
                    </div>
                    {isPremium && currentSubscriptionId && (
                      <button
                        onClick={() => cancelSubscription(currentSubscriptionId)}
                        disabled={cancellingSubscription}
                        className="flex items-center gap-2 cursor-pointer font-bold px-3 py-3 rounded-lg justify-center w-full transition-opacity active:scale-[0.98] border-2 border-red-500 text-red-500 bg-white hover:bg-red-50"
                      >
                        <XCircle className="w-5 h-5" />
                        {cancellingSubscription ? "Cancelling..." : "Cancel Subscription"}
                      </button>
                    )}
                  </div>
                ) : (
                  <button
                    onClick={() => navigate(`/shop/subscription/${encodeURIComponent(plan.name)}`)}
                    className={`flex items-center gap-2 cursor-pointer font-bold px-3 py-4 rounded-lg justify-center w-full transition-opacity active:scale-[0.98] ${isPremium
                      ? "text-[#2563EB] bg-white hover:bg-gray-50"
                      : "bg-[#2563EB] text-white hover:bg-blue-700"
                      }`}
                  >
                    Upgrade to {plan.name}
                    <MoveRight className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Subscription;