import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check, ChevronLeft, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";
import {
    getPlans,
    initiateSubscription,
} from "@/services/shop/subscription_api";

declare global {
    interface Window {
        Razorpay: any;
    }
}

interface Plan {
    id: number;
    name: string;
    monthlyPrice: number;
    yearlyPrice?: number;
    features: Record<string, boolean | number>;
}

const SubscriptionDetail = () => {
    const { planName } = useParams<{ planName: string }>();
    const { user } = useAuth();
    const shopPublicId = user?.publicId;

    const navigate = useNavigate();
    const [plan, setPlan] = useState<Plan | null>(null);
    const [loading, setLoading] = useState(true);
    const [subscribing, setSubscribing] = useState(false);

    useEffect(() => {
        const fetchPlan = async () => {
            try {
                console.log("Fetching plans for name:", planName);
                const res = await getPlans();
                const planArray: Plan[] = Array.isArray(res?.data) ? res.data : Array.isArray(res) ? res : [];

                // Robust matching: decode, trim, and case-insensitive
                const decodedName = decodeURIComponent(planName || "").trim().toLowerCase();
                const foundPlan = planArray.find(p =>
                    p.name.trim().toLowerCase() === decodedName
                );

                const finalizedPlan = foundPlan || null;
                console.log("SubscriptionDetail: Finalized plan:", finalizedPlan);
                setPlan(finalizedPlan);
            } catch (error) {
                console.error("Failed to fetch plan details", error);
            } finally {
                setLoading(false);
            }
        };

        if (planName) {
            fetchPlan();
        } else {
            console.warn("No planName provided in URL");
            setLoading(false);
        }
    }, [planName]);

    const loadRazorpayScript = () => {
        return new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = "https://checkout.razorpay.com/v1/checkout.js";
            script.async = true;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        if (!plan) {
            console.error("Payment action failed: Plan is null");
            return;
        }
        if (!shopPublicId) {
            console.error("Payment action failed: shopPublicId is missing");
            toast.error("User session not found. Please login again.");
            return;
        }

        try {
            setSubscribing(true);

            // Load Razorpay script
            const isLoaded = await loadRazorpayScript();
            if (!isLoaded) {
                toast.error("Failed to load Razorpay SDK. Check your internet connection.");
                return;
            }

            console.log("Initiating subscription request...", { shopPublicId, planId: plan.id });
            let res;
            try {
                res = await initiateSubscription({
                    shopPublicId,
                    planId: plan.id,
                });
            } catch (err: any) {
                // If the subscription already exists but is pending, the backend might return it in the error response
                const errorData = err.response?.data;
                if (errorData?.razorpaySubscriptionId || errorData?.data?.razorpaySubscriptionId) {
                    res = errorData;
                    console.log("Using existing subscription from error response:", res);
                } else {
                    throw err;
                }
            }

            const razorpaySubscriptionId = res?.data?.razorpaySubscriptionId || res?.razorpaySubscriptionId;
            const shopData = res?.data?.shop || res?.shop;

            if (razorpaySubscriptionId) {
                const options = {
                    key: import.meta.env.VITE_RAZORPAY_KEY_ID || import.meta.env.RAZORPAY_KEY_ID,
                    subscription_id: razorpaySubscriptionId,
                    name: "Shopynker",
                    description: `${plan.name} Subscription`,
                    image: "/logo.png", // Replace with your logo if available
                    handler: function (response: any) {
                        console.log("Payment successful:", response);
                        navigate(`/shop/subscription/success?plan=${encodeURIComponent(plan.name)}&sub_id=${response.razorpay_subscription_id}`);
                    },
                    prefill: {
                        name: shopData?.name || "",
                        email: shopData?.email || "",
                        contact: shopData?.phone || "",
                    },
                    notes: {
                        shopPublicId: shopPublicId,
                        planId: plan.id
                    },
                    theme: {
                        color: "#2563EB",
                    },
                    modal: {
                        ondismiss: function() {
                            setSubscribing(false);
                        }
                    }
                };

                const rzp = new window.Razorpay(options);
                rzp.open();
            } else {
                console.warn("Payment initiation response missing razorpaySubscriptionId:", res);
                toast.error(res?.message || "Failed to initiate payment. Please try again.");
            }
        } catch (error: any) {
            console.error("Critical error during payment initiation:", error);
            const message = error.response?.data?.message || "An error occurred while initiating payment.";
            toast.error(message);
        } finally {
            setSubscribing(false);
        }
    };

    const formatFeatureLabel = (key: string, value: boolean | number) => {
        const result = key.replace(/([A-Z])/g, " $1");
        const finalKey = result.charAt(0).toUpperCase() + result.slice(1);
        if (typeof value === "number") return `${value} ${finalKey}`;
        return finalKey;
    };

    if (loading) {
        return <div className="flex items-center justify-center h-screen text-gray-500">Loading plan details...</div>;
    }

    if (!plan) {
        return (
            <div className="flex flex-col items-center justify-center h-screen">
                <h1 className="text-2xl font-bold text-gray-900">Plan not found</h1>
                <Button onClick={() => navigate("/shop/subscription")} className="mt-4 bg-[#2563EB]">
                    Back to Plans
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto px-6 py-10 mb-20">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => navigate(-1)}
                >
                    <ChevronLeft size={24} />
                </Button>
                <h1 className="text-3xl font-bold text-gray-900">{plan.name} Plan</h1>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 flex flex-col gap-8 transition-all hover:shadow-2xl">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">{plan.name}</h2>
                        <p className="text-gray-500 mt-2 text-lg">Everything you need to grow your shop</p>
                    </div>
                    <div className="text-right">
                        <div className="flex items-baseline gap-1">
                            <span className="text-4xl font-extrabold text-[#2563EB]">
                                ₹{plan.monthlyPrice}
                            </span>
                            <span className="text-gray-400 font-medium">/mo</span>
                        </div>
                    </div>
                </div>

                <div className="h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent w-full" />

                <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-6">Plan Features</h3>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {Object.entries(plan.features || {}).map(([key, value]) => {
                            if (value === false || value === 0) return null;
                            return (
                                <li key={key} className="flex items-start gap-3 text-gray-700 group transition-colors hover:text-gray-900">
                                    <div className="mt-1 bg-green-50 p-1.5 rounded-full group-hover:bg-green-100 transition-colors">
                                        <Check className="text-green-600" size={14} />
                                    </div>
                                    <span className="font-medium">{formatFeatureLabel(key, value)}</span>
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                    <Button
                        className="w-full py-8 text-xl font-bold bg-[#2563EB] hover:bg-[#1d4ed8] shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transition-all active:scale-[0.99] flex gap-3"
                        onClick={handlePayment}
                        disabled={subscribing}
                    >
                        {subscribing ? (
                            <span className="animate-pulse">Processing Payment...</span>
                        ) : (
                            <>
                                <CreditCard size={24} />
                                Proceed to Payment
                            </>
                        )}
                    </Button>

                    {/* Dummy Simulation Button for User Testing */}
                    <Button
                        variant="outline"
                        className="w-full py-6 text-sm font-medium border-dashed border-gray-300 text-gray-400 hover:text-green-600 hover:border-green-300 hover:bg-green-50 transition-all"
                        onClick={() => navigate(`/shop/subscription/success?plan=${encodeURIComponent(plan.name)}`)}
                    >
                        Simulate Payment Success (Demo Only)
                    </Button>

                    <p className="text-center text-xs text-gray-400 mt-2 font-medium italic">
                        Secured by Razorpay. Cancel anytime.
                    </p>
                </div>
            </div>

            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50">
                <h4 className="text-sm font-bold text-blue-900 mb-2">Need help?</h4>
                <p className="text-sm text-blue-700 leading-relaxed">
                    If you have questions about which plan is right for you, our support team is available 24/7 to assist.
                </p>
            </div>

            <div className="text-center">
                <p className="text-xs text-gray-400 font-medium">
                    By confirming, you agree to Shopynker's <span className="underline cursor-pointer hover:text-gray-600">Terms</span> and <span className="underline cursor-pointer hover:text-gray-600">Privacy Policy</span>.
                </p>
            </div>
        </div>
    );
};

export default SubscriptionDetail;
