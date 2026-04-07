import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getBadge, assignBadge } from "@/services/admin/badge_api";
import { Award, X } from "lucide-react";
import { toast } from "react-toastify";

type Badge = {
  id: number;
  badgeName: string;
  criteria: string;
  icon: string | null;
};

type Props = {
  userId: string;
  userName: string;
  onClose: () => void;
};

const AssignBadgeDialog = ({ userId, userName, onClose }: Props) => {
  const queryClient = useQueryClient();
  const [selectedBadgeId, setSelectedBadgeId] = useState<number | null>(null);

  const { data: badges, isLoading } = useQuery<Badge[]>({
    queryKey: ["AdminBadge"],
    queryFn: getBadge,
  });

  const mutation = useMutation({
    mutationFn: () => assignBadge(userId, selectedBadgeId!),
    onSuccess: () => {
      toast.success(`Badge assigned to ${userName}!`);
      queryClient.invalidateQueries({ queryKey: ["AdminBadge"] });
      onClose();
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || "Failed to assign badge.");
    },
  });

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Assign Badge</h2>
            <p className="text-sm text-gray-500">to <span className="font-medium text-blue-600">{userName}</span></p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Badge List */}
        {isLoading ? (
          <p className="text-sm text-gray-500 text-center py-6">Loading badges...</p>
        ) : !badges || badges.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-6">No badges available.</p>
        ) : (
          <div className="flex flex-col gap-2 max-h-64 overflow-y-auto">
            {badges.map((badge) => (
              <button
                key={badge.id}
                onClick={() => setSelectedBadgeId(badge.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                  selectedBadgeId === badge.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
              >
                {badge.icon ? (
                  <img src={badge.icon} alt={badge.badgeName} className="w-9 h-9 object-contain" />
                ) : (
                  <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center">
                    <Award size={18} className="text-blue-600" />
                  </div>
                )}
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-900">{badge.badgeName}</span>
                  <span className="text-xs text-gray-500 truncate max-w-[200px]">{badge.criteria}</span>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Footer Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => mutation.mutate()}
            disabled={!selectedBadgeId || mutation.isPending}
            className="flex-1 px-4 py-2 bg-blue-600 rounded-lg text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {mutation.isPending ? "Assigning..." : "Assign Badge"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignBadgeDialog;
