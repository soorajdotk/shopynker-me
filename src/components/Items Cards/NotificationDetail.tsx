import { useQuery } from "@tanstack/react-query";
import { Bell, Calendar, Tag, Info } from "lucide-react";
import { Skeleton } from "../ui/skeleton";
import { getNotificationDetails } from "@/services/admin/notification_api";

interface NotificationDetailProps {
    notificationId: number;
}

const NotificationDetail = ({ notificationId }: NotificationDetailProps) => {
    const { data, isLoading, error } = useQuery({
        queryKey: ["notification-detail", notificationId],
        queryFn: () => getNotificationDetails(notificationId),
        enabled: !!notificationId,
    });

    if (isLoading) {
        return (
            <div className="flex flex-col gap-6 p-6">
                <Skeleton className="h-8 w-3/4 rounded-lg bg-gray-200" />
                <Skeleton className="h-32 w-full rounded-xl bg-gray-200" />
                <div className="flex flex-col gap-3">
                    <Skeleton className="h-4 w-1/2 bg-gray-200" />
                    <Skeleton className="h-4 w-1/3 bg-gray-200" />
                </div>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="flex flex-col items-center justify-center p-10 text-gray-500">
                <Info className="size-12 mb-4 opacity-20" />
                <p>Failed to load notification details.</p>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-6 p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Title & Icon */}
            <div className="flex items-start gap-4">
                <div className="bg-blue-600 p-3 rounded-full text-white shadow-lg shadow-blue-500/20">
                    <Bell size={24} />
                </div>
                <div className="flex flex-col gap-1">
                    <h2 className="text-xl font-bold text-gray-900 leading-tight">
                        {data.title}
                    </h2>
                    <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                        <Calendar size={14} />
                        {new Date(data.sentAt || data.created_at).toLocaleString()}
                    </div>
                </div>
            </div>

            {/* Body */}
            <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-sm md:text-base">
                    {data.body}
                </p>
            </div>

            {/* Meta Info */}
            <div className="grid grid-cols-2 gap-4 mt-2">
                {data.type && (
                    <div className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
                        <Tag size={18} className="text-blue-500" />
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Type</span>
                            <span className="text-sm font-semibold text-gray-700 capitalize">{data.type.replace(/_/g, ' ')}</span>
                        </div>
                    </div>
                )}
                {data.targetType && (
                    <div className="flex items-center gap-3 p-3 bg-white border border-gray-100 rounded-xl shadow-sm">
                        <Info size={18} className="text-purple-500" />
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Recipient</span>
                            <span className="text-sm font-semibold text-gray-700 capitalize">{data.targetType}</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Action Button if URL exists */}
            {data.actionUrl && (
                <button
                    onClick={() => {
                        const url = data.actionUrl.startsWith("http") ? data.actionUrl : "https://" + data.actionUrl;
                        window.open(url, "_blank", "noopener,noreferrer");
                    }}
                    className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-500/20"
                >
                    Open link
                </button>
            )}
        </div>
    );
};

export default NotificationDetail;
