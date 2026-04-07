import { Link, useLocation } from "react-router-dom";
import { Gift, Home, Package, UsersRound, Settings, Bell, LogOut, CreditCard, Sparkles } from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { shopName_icon } from "@/constants/IconExport";

const ShopDesktopSidebar = () => {
    const location = useLocation();
    const { logout } = useAuth();

    return (
        <div className="hidden md:flex flex-col w-64 bg-white border-r border-gray-200 h-screen sticky top-0 px-4 py-6 gap-2 shrink-0">
            <div className="mb-8 px-2">
                <img src={shopName_icon} alt="shop icon" className="w-40 mb-2" />
                <h2 className="text-lg font-bold text-gray-800">Shop Panel</h2>
            </div>

            <div className="flex flex-col flex-1 gap-1">
                <Link
                    to="/shop"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Home className="w-5 h-5" />
                    <span>Dashboard</span>
                </Link>
                <Link
                    to="/shop/products"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/products" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Package className="w-5 h-5" />
                    <span>Products</span>
                </Link>
                <Link
                    to="/shop/todays-special"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/todays-special" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Sparkles className="w-5 h-5" />
                    <span>Today's Special</span>
                </Link>
                <Link
                    to="/shop/customers"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/customers" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <UsersRound className="w-5 h-5" />
                    <span>Customers</span>
                </Link>
                <Link
                    to="/shop/offers"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/offers" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Gift className="w-5 h-5" />
                    <span>Offers</span>
                </Link>
                <Link
                    to="/shop/loyalty"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/loyalty" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Gift className="w-5 h-5" />
                    <span>Loyalty</span>
                </Link>
                <Link
                    to="/shop/my-subscriptions"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/my-subscriptions" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <CreditCard className="w-5 h-5" />
                    <span>Subscriptions</span>
                </Link>
            </div>

            {/* Quick Actions */}
            <div className="mt-auto border-t border-gray-200 pt-4 flex flex-col gap-1">

                <Link
                    to="/shop/notification"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/notification" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Bell className="w-5 h-5" />
                    <span>Notifications</span>
                </Link>
                <Link
                    to="/shop/settings"
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${location.pathname === "/shop/settings" ? "bg-blue-50 text-blue-600 font-medium" : "text-gray-600 hover:bg-gray-100"
                        }`}
                >
                    <Settings className="w-5 h-5" />
                    <span>Settings</span>
                </Link>

                <button
                    onClick={() => logout()}
                    className="flex items-center gap-3 p-3 rounded-lg transition-colors text-red-600 hover:bg-red-50 text-left w-full mt-2"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default ShopDesktopSidebar;
