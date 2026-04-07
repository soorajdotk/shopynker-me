import { useState } from "react";
import { Trophy, TrendingUp, Users, Eye } from "lucide-react";

type PerformerType = {
    id: number;
    name: string;
    image: string;
    followers: number;
    views: number;
    products: number;
    rank: number;
};

const TopPerformers = () => {
    const [activeTab, setActiveTab] = useState<"shops" | "products">("shops");

    // Mock data - replace with actual API call
    const topShops: PerformerType[] = [
        { id: 1, name: "Tech Store", image: "", followers: 1250, views: 5420, products: 45, rank: 1 },
        { id: 2, name: "Fashion Hub", image: "", followers: 980, views: 4100, products: 120, rank: 2 },
        { id: 3, name: "Food Corner", image: "", followers: 850, views: 3800, products: 35, rank: 3 },
    ];

    const getRankColor = (rank: number) => {
        if (rank === 1) return "bg-yellow-400 text-yellow-900";
        if (rank === 2) return "bg-gray-300 text-gray-900";
        if (rank === 3) return "bg-orange-400 text-orange-900";
        return "bg-blue-100 text-blue-900";
    };

    return (
        <div className="flex flex-col gap-4 p-6 max-w-7xl mx-auto">
            <div className="flex items-center gap-3 mb-4">
                <Trophy className="w-8 h-8 text-yellow-500" />
                <h1 className="text-3xl font-bold">Top Performers</h1>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 border-b">
                <button
                    onClick={() => setActiveTab("shops")}
                    className={`px-6 py-3 font-medium transition-colors ${activeTab === "shops"
                            ? "border-b-2 border-blue-600 text-blue-600"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                >
                    Top Shops
                </button>
                <button
                    onClick={() => setActiveTab("products")}
                    className={`px-6 py-3 font-medium transition-colors ${activeTab === "products"
                            ? "border-b-2 border-blue-600 text-blue-600"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                >
                    Top Products
                </button>
            </div>

            {/* Content */}
            <div className="grid gap-4">
                {topShops.map((shop) => (
                    <div
                        key={shop.id}
                        className="flex items-center gap-4 p-4 bg-white rounded-lg shadow hover:shadow-md transition-shadow"
                    >
                        {/* Rank Badge */}
                        <div
                            className={`flex items-center justify-center w-12 h-12 rounded-full font-bold text-lg ${getRankColor(
                                shop.rank
                            )}`}
                        >
                            {shop.rank}
                        </div>

                        {/* Shop Image */}
                        <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                            {shop.image ? (
                                <img src={shop.image} alt={shop.name} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-2xl font-bold text-gray-400">
                                    {shop.name.charAt(0)}
                                </span>
                            )}
                        </div>

                        {/* Shop Info */}
                        <div className="flex-1">
                            <h3 className="font-semibold text-lg">{shop.name}</h3>
                            <div className="flex gap-4 mt-1 text-sm text-gray-600">
                                <span className="flex items-center gap-1">
                                    <Users className="w-4 h-4" />
                                    {shop.followers} followers
                                </span>
                                <span className="flex items-center gap-1">
                                    <Eye className="w-4 h-4" />
                                    {shop.views} views
                                </span>
                                <span className="flex items-center gap-1">
                                    <TrendingUp className="w-4 h-4" />
                                    {shop.products} products
                                </span>
                            </div>
                        </div>

                        {/* Score */}
                        <div className="text-right">
                            <div className="text-2xl font-bold text-blue-600">
                                {(shop.followers + shop.views / 10).toFixed(0)}
                            </div>
                            <div className="text-xs text-gray-500">Score</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TopPerformers;
