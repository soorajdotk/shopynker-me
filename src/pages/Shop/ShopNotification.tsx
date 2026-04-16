import React, { useState } from "react";
import { ArrowLeft, Send, Inbox, Bell, CheckCheck, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
    getNotificationData,
    markAllNotificationsAsRead,
    clearMyNotifications,

} from "@/services/public/public_api";
import NotificatonCard from "../../components/Items Cards/NotificatonCard";
import NotificationsCardSkeleton from "@/components/Skeleton/NotificationsCardSkeleton";

const ShopNotification = () => {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const [activeTab, setActiveTab] = useState<"inbox" | "send">("inbox");

    // Send State
    const [recipient, setRecipient] = useState("all");
    const [title, setTitle] = useState("");
    const [message, setMessage] = useState("");

    // Inbox Data
   const { data: notifications, isLoading, } = useQuery({ queryKey: ["notifications-data"],
     queryFn: getNotificationData, enabled: activeTab === "inbox" });
     
    const markAllMutation = useMutation({
        mutationFn: markAllNotificationsAsRead,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications-data"] });
            queryClient.invalidateQueries({ queryKey: ["unread-notification-count"] });
            toast.success("All notifications marked as read");
        }
    });

    const clearAllMutation = useMutation({
        mutationFn: clearMyNotifications,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["notifications-data"] });
            queryClient.invalidateQueries({ queryKey: ["unread-notification-count"] });
            toast.success("Notifications cleared");
        }
    });



    

    const handleSendNotification = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !message.trim()) {
            toast.error("Please fill out both the title and the message.");
            return;
        }

        // Static Success Response (as per previous code)
        toast.success("Notification sent successfully to followers!");
        setTitle("");
        setMessage("");
        setActiveTab("inbox");
    };
console.log("Token:", localStorage.getItem("accessToken"));
    return (
        <div className="w-full flex justify-center bg-gray-50 min-h-screen">
            <div className="w-full max-w-2xl bg-white p-6 md:p-10 shadow-sm border border-gray-100 min-h-screen">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => navigate("/shop")}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-700" />
                        </button>
                        <h1 className="text-2xl font-bold text-gray-900">
                            Notifications
                        </h1>
                    </div>

                    {activeTab === "inbox" && notifications && notifications.length > 0 && (
                        <div className="flex gap-2">
                            <button
                                onClick={() => markAllMutation.mutate()}
                                disabled={markAllMutation.isPending}
                                className="p-2 rounded-lg bg-gray-50 text-blue-600 hover:bg-blue-50 transition-colors disabled:opacity-50"
                                title="Mark all as read"
                            >
                                <CheckCheck size={20} />
                            </button>
                            <button
                                onClick={() => {
                                    if (window.confirm("Clear all notifications?")) {
                                        clearAllMutation.mutate();
                                    }
                                }}
                                disabled={clearAllMutation.isPending}
                                className="p-2 rounded-lg bg-gray-50 text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                                title="Clear all"
                            >
                                <Trash2 size={20} />
                            </button>
                        </div>
                    )}
                </div>

                {/* Tabs */}
                <div className="flex border-b mb-8">
                    <button
                        onClick={() => setActiveTab("inbox")}
                        className={`flex items-center gap-2 px-6 py-3 font-medium transition-all border-b-2 ${activeTab === "inbox"
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        <Inbox size={18} />
                        Inbox
                    </button>
                    <button
                        onClick={() => setActiveTab("send")}
                        className={`flex items-center gap-2 px-6 py-3 font-medium transition-all border-b-2 ${activeTab === "send"
                            ? "border-blue-600 text-blue-600"
                            : "border-transparent text-gray-500 hover:text-gray-700"
                            }`}
                    >
                        <Send size={18} />
                        Send Notification
                    </button>
                </div>

                {activeTab === "inbox" ? (
                    <div className="flex flex-col gap-4">
                        {isLoading ? (
                            <>
                                <NotificationsCardSkeleton />
                                <NotificationsCardSkeleton />
                                <NotificationsCardSkeleton />
                            </>
                        ) : notifications && notifications.length > 0 ? (
                            notifications.map((notif: any) => (
                                <NotificatonCard key={notif.id} notification={notif} />
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-20 gap-4">
                                <div className="p-6 rounded-full bg-gray-50 text-gray-300">
                                    <Bell size={48} />
                                </div>
                                <p className="text-gray-500 font-medium">No notifications yet</p>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="animate-in fade-in duration-300">
                        {/* Info Box */}
                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-8">
                            <p className="text-sm text-blue-800 font-medium">
                                Broadcast messages to your shop's followers.
                                Updates appear directly in their notification feed.
                            </p>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSendNotification} className="flex flex-col gap-6">
                            {/* Recipient Selection */}
                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">Send To</label>
                                <select
                                    value={recipient}
                                    onChange={(e) => setRecipient(e.target.value)}
                                    className="w-full border border-gray-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition-all"
                                >
                                    <option value="all">All Followers</option>
                                    <option value="recent">Recent Customers (Last 30 days)</option>
                                    <option value="active">Active Shoppers</option>
                                </select>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">
                                    Notification Title <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    placeholder="e.g. Flash Sale This Weekend!"
                                    className="w-full border border-gray-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white transition-all"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className="text-sm font-bold text-gray-700">
                                    Message content <span className="text-red-500">*</span>
                                </label>
                                <textarea
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Write the details of your announcement here..."
                                    rows={5}
                                    className="w-full border border-gray-200 rounded-xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white resize-none transition-all"
                                />
                            </div>

                            <button
                                type="submit"
                                className="mt-4 flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20"
                            >
                                <Send className="w-4 h-4" />
                                Send Notification
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ShopNotification;
