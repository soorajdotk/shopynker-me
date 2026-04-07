import { useNavigate, useSearchParams } from "react-router-dom";
import {
    CheckCircle2,
    ArrowRight,
    Zap,
    Tag,
    Clock,
    X,
    Award
} from "lucide-react";
import { Button } from "@/components/ui/button";

const SubscriptionSuccess = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const planName = searchParams.get("plan") || "Premium";
    const orderId = `#PRM-${Math.floor(1000000 + Math.random() * 9000000)}`;
    const date = new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
    });

    return (
        <div className="min-h-screen bg-[#070B14] flex flex-col items-center justify-center p-4 py-12">
            {/* Modal-like Card */}
            <div className="w-full max-w-[440px] bg-[#0F172A] rounded-[32px] border border-white/5 overflow-hidden shadow-2xl relative animate-in fade-in zoom-in duration-500">

                {/* Close Button */}
                <button
                    onClick={() => navigate("/shop")}
                    className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-20"
                >
                    <X size={24} />
                </button>

                {/* Header Section */}
                <div className="flex flex-col items-center pt-12 pb-8 px-8 text-center bg-gradient-to-b from-[#1E293B]/20 to-transparent">
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-[#2563EB] rounded-full blur-2xl opacity-40 animate-pulse" />
                        <div className="w-24 h-24 bg-[#2563EB] rounded-full flex items-center justify-center relative z-10 shadow-xl">
                            <Award size={48} className="text-white" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 bg-[#FFE67C] rounded-full p-1.5 z-20 border-4 border-[#0F172A]">
                            <CheckCircle2 size={16} className="text-black" />
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-white mb-2 underline underline-offset-8 decoration-blue-500/30">Welcome to {planName}!</h1>
                    <p className="text-gray-400 text-sm leading-relaxed px-4">
                        Your upgrade was successful. You now have access to exclusive benefits.
                    </p>
                </div>

                {/* Perks Section */}
                <div className="bg-[#141C2F] px-8 py-8">
                    <h3 className="text-[#2563EB] text-[11px] font-bold tracking-[0.15em] uppercase mb-6">
                        YOUR NEW PERKS
                    </h3>

                    <ul className="space-y-6">
                        <li className="flex items-center gap-4 group">
                            <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center text-[#2563EB] group-hover:bg-blue-500/20 transition-all">
                                <Zap size={20} />
                            </div>
                            <span className="text-gray-200 font-medium">Unlocked All Features</span>
                        </li>
                        <li className="flex items-center gap-4 group">
                            <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center text-[#2563EB] group-hover:bg-blue-500/20 transition-all">
                                <Tag size={20} />
                            </div>
                            <span className="text-gray-200 font-medium">Exclusive Discounts</span>
                        </li>
                        <li className="flex items-center gap-4 group">
                            <div className="w-10 h-10 bg-blue-500/10 rounded-full flex items-center justify-center text-[#2563EB] group-hover:bg-blue-500/20 transition-all">
                                <Clock size={20} />
                            </div>
                            <span className="text-gray-200 font-medium">Priority Support Access</span>
                        </li>
                    </ul>
                </div>

                {/* Order Summary */}
                <div className="px-8 py-6 border-t border-white/5 flex flex-col gap-3 bg-[#0F172A]">
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-500 uppercase tracking-widest">Order ID</span>
                        <span className="text-gray-300 font-mono font-bold tracking-tight">{orderId}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                        <span className="text-gray-500 uppercase tracking-widest">Date</span>
                        <span className="text-gray-300 font-medium">{date}</span>
                    </div>
                </div>

                {/* Decorative Visual */}
                <div className="h-24 w-full relative overflow-hidden bg-[#0F172A]">
                    <div className="absolute inset-0 opacity-40 bg-gradient-to-r from-[#2563EB]/20 via-[#FFE67C]/10 to-transparent skew-y-12 translate-y-8" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[120%] h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent blur-sm rotate-[10deg]" />
                        <div className="w-[120%] h-[1px] bg-gradient-to-r from-transparent via-[#FFE67C]/30 to-transparent blur-sm rotate-[-5deg] translate-y-4" />
                    </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-8 flex flex-col gap-3 bg-[#0F172A]">
                    <Button
                        className="w-full h-14 bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-base rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-900/20"
                        onClick={() => navigate("/shop")}
                    >
                        Go to Dashboard
                        <ArrowRight size={18} className="ml-2" />
                    </Button>
                    <Button
                        variant="ghost"
                        className="w-full h-14 bg-[#1E293B] hover:bg-[#334155] text-gray-300 font-semibold text-base rounded-2xl border border-white/5 transition-all"
                        onClick={() => navigate("/shop/my-subscriptions")}
                    >
                        Explore Plan Details
                    </Button>
                </div>
            </div>

            {/* Support Link */}
            <p className="mt-8 text-gray-400 text-sm">
                Need help? <button className="text-[#2563EB] font-semibold hover:underline">Contact Support</button>
            </p>
        </div>
    );
};

export default SubscriptionSuccess;
